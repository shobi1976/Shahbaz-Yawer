import express, { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs/promises';
import path from 'path';
import zlib from 'zlib';
import dotenv from 'dotenv';
import { injectRouteSeoHtml, normalizePathname } from './src/data/routeMeta';
import { CANONICAL_FAQS } from './src/data/canonicalContent';
import { VIDEO_GUIDES, buildVideoObjectJsonLd } from './src/data/videoGuides';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.disable('x-powered-by');
app.use(express.json());

const FAQ_SCHEMA_JSON = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://ludodethroned.com/faq#faq',
  mainEntity: CANONICAL_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
});

const ROUTE_VIDEO_SCHEMAS: Record<string, string> = {
  '/how-to-play': JSON.stringify(buildVideoObjectJsonLd(VIDEO_GUIDES['how-to-play'])),
  '/rules': JSON.stringify(buildVideoObjectJsonLd(VIDEO_GUIDES.rules)),
  '/strategies': JSON.stringify(buildVideoObjectJsonLd(VIDEO_GUIDES.strategies)),
};

const COMPRESSIBLE_MIME_RE = /^(text\/|application\/(javascript|json|manifest\+json|xml|xhtml\+xml)|image\/svg\+xml)/i;

function edgeCacheHeaders(req: Request, res: Response, next: NextFunction) {
  const urlPath = req.path;
  if (urlPath.startsWith('/assets/')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (/\.(webp|avif|mp4|webm|woff2?|png|jpe?g|svg|ico)$/i.test(urlPath)) {
    res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
  }
  next();
}

function productionCompressionMiddleware(req: Request, res: Response, next: NextFunction) {
  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }

  const supportsBrotli = /\bbr\b/.test(acceptEncoding);
  const supportsGzip = /\bgzip\b/.test(acceptEncoding);
  if (!supportsBrotli && !supportsGzip) {
    return next();
  }

  const origWrite = res.write.bind(res);
  const origEnd = res.end.bind(res);
  let stream: zlib.BrotliCompress | zlib.Gzip | null = null;
  let initialized = false;

  const initCompressionIfEligible = () => {
    if (initialized) return;
    initialized = true;

    if (res.getHeader('Content-Encoding')) return;
    const contentType = String(res.getHeader('Content-Type') || '');
    if (!COMPRESSIBLE_MIME_RE.test(contentType)) return;

    res.removeHeader('Content-Length');
    res.setHeader('Vary', 'Accept-Encoding');

    if (supportsBrotli) {
      res.setHeader('Content-Encoding', 'br');
      stream = zlib.createBrotliCompress({
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
      });
    } else {
      res.setHeader('Content-Encoding', 'gzip');
      stream = zlib.createGzip({ level: 6 });
    }

    stream.on('data', (chunk) => origWrite(chunk));
    stream.on('end', () => origEnd());
  };

  res.write = ((chunk: unknown, encoding?: BufferEncoding | ((error: Error | null | undefined) => void), cb?: (error: Error | null | undefined) => void) => {
    initCompressionIfEligible();
    if (stream) {
      return stream.write(chunk as Buffer, encoding as BufferEncoding, cb);
    }
    return origWrite(chunk as Buffer, encoding as BufferEncoding, cb);
  }) as typeof res.write;

  res.end = ((chunk?: unknown, encoding?: BufferEncoding | (() => void), cb?: () => void) => {
    initCompressionIfEligible();
    if (stream) {
      if (chunk) {
        stream.end(chunk as Buffer, encoding as BufferEncoding, cb);
      } else {
        stream.end(cb as (() => void) | undefined);
      }
      return res;
    }
    return origEnd(chunk as Buffer, encoding as BufferEncoding, cb);
  }) as typeof res.end;

  next();
}

function isHtmlPageRequest(req: Request): boolean {
  if (req.method !== 'GET') return false;
  const p = req.path;
  if (
    p.startsWith('/@') ||
    p.startsWith('/src/') ||
    p.startsWith('/node_modules/') ||
    p.startsWith('/assets/') ||
    p.startsWith('/api/')
  ) {
    return false;
  }
  const lastSegment = p.split('/').pop() || '';
  if (lastSegment.includes('.') && !lastSegment.endsWith('.html')) {
    return false;
  }
  const accept = req.headers.accept || '';
  return accept.includes('text/html') || accept.includes('*/*') || accept === '';
}

async function startServer() {
  app.use(edgeCacheHeaders);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.get('*', async (req, res, next) => {
      if (!isHtmlPageRequest(req)) {
        return next();
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        const template = await fs.readFile(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        const normalizedPath = normalizePathname(req.path);
        const { html, statusCode } = injectRouteSeoHtml(transformed, normalizedPath, {
          faqSchemaJson: normalizedPath === '/faq' ? FAQ_SCHEMA_JSON : undefined,
          videoSchemaJson: ROUTE_VIDEO_SCHEMAS[normalizedPath],
        });
        res.status(statusCode).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    app.use(productionCompressionMiddleware);
    const distDir = path.resolve(process.cwd(), 'dist');
    const distIndexHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');

    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
        etag: true,
      })
    );

    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
        etag: true,
      })
    );

    app.get('*', (req, res) => {
      const normalizedPath = normalizePathname(req.path);
      const { html, statusCode } = injectRouteSeoHtml(distIndexHtml, normalizedPath, {
        faqSchemaJson: normalizedPath === '/faq' ? FAQ_SCHEMA_JSON : undefined,
        videoSchemaJson: ROUTE_VIDEO_SCHEMAS[normalizedPath],
      });
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.status(statusCode).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer();
