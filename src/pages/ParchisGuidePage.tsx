import React from 'react';
import { Link } from 'react-router-dom';
import { Dices, ShieldAlert, Users, Globe, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { RelatedPages } from '../components/RelatedPages';
import { sound } from '../utils/audio';

const PARCHIS_HREFLANG_LINKS = [
  { hreflang: 'en', path: '/parcheesi-2-dice-rules' },
  { hreflang: 'es', path: '/parchis-online-dos-dados' },
  { hreflang: 'x-default', path: '/parcheesi-2-dice-rules' },
];

export const ParchisGuidePage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <SEO
        title="Jugar Parchís Online con Dos Dados (4 y 5 Jugadores) | Ludo Dethroned 3D"
        description="Juega Parchís 3D online con amigos en el navegador sin descargar nada. Descubre las reglas de dos dados, comer ficha obligatoria, barreras de fichas, opción de 5 jugadores y salas de voz."
        canonicalPath="/parchis-online-dos-dados"
        htmlLang="es"
        alternateLinks={PARCHIS_HREFLANG_LINKS}
      />

      {/* Hero Header Card */}
      <div className="text-center mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/14 via-transparent to-[#FC734D]/12 pointer-events-none opacity-85" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black tracking-widest uppercase">
              <Dices className="w-4 h-4 text-[#FC734D]" />
              <span>ESPAÑA &amp; LATINOAMÉRICA • PARCHÍS 3D</span>
            </span>
            <Link
              to="/parcheesi-2-dice-rules"
              onClick={() => sound.playClick(450)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#05121d]/85 hover:bg-[#0297DE]/20 border border-[#FC734D]/60 text-[#FC734D] text-xs font-mono font-bold transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Read in English (Parcheesi)</span>
            </Link>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight leading-tight">
            Parchís Online con <span className="text-[#FC734D]">Dos Dados</span> en 3D (4 y 5 Jugadores)
          </h1>

          <p className="text-slate-200 font-medium text-sm sm:text-lg mt-4 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Si te encanta jugar <strong className="text-white">Parchís</strong> en España o Latinoamérica —o aplicaciones móviles como <strong className="text-white">Parchisi STAR</strong>—, en <strong className="text-[#FC734D]">Ludo Dethroned 5 Way &amp; 4 Way Two Dice</strong> juegas directo desde el navegador con dados 3D, fichas 3D, capturas obligatorias, barreras reales y hasta <strong className="text-white">5 jugadores</strong> en el mismo tablero.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/play-4-way"
              onClick={() => sound.playClick(500)}
              className="px-6 py-3.5 rounded-2xl bg-[#0297DE] hover:bg-[#0284c7] text-white font-black font-['Chakra_Petch'] text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(2,151,222,0.48)] transition-all inline-flex items-center gap-2"
            >
              <span>Jugar 4-Way / 1v1 (2 Dados)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/play-5-way"
              onClick={() => sound.playClick(500)}
              className="px-6 py-3.5 rounded-2xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-black font-['Chakra_Petch'] text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(252,115,77,0.45)] transition-all inline-flex items-center gap-2"
            >
              <span>Jugar 5-Way (5 Jugadores)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Reglas del Parchís adaptadas a Ludo Dethroned */}
      <section className="mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 border border-[#FC734D]/60 text-[#FC734D] text-xs font-mono font-black tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>REGLAS DEL PARCHÍS CON DOS DADOS ELEVADAS AL MÁXIMO</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black font-['Chakra_Petch'] text-white uppercase mb-6">
          Lo que Todo Jugador de Parchís Reconoce al Instante
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#0297DE]">
              1. Dos Dados, Doble Toque y Regla de Entrada Exacta
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              En cada turno lanzas dos dados. Repártelos entre dos fichas o haz doble toque sobre una ficha activa en pista (con ambos dados libres) para avanzar la suma combinada. Además, no puedes entrar al camino de color ni ganar con un solo dado si el otro queda sin usar en 3 casos: Ficha Única, 4.ª ficha exterior final (con 3 ya dentro) o dado restante muerto.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#FC734D]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#FC734D]">
              2. Barreras y Escudos Reales (2 a 4 Fichas)
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              Como las barreras clásicas del Parchís, 2, 3 o 4 fichas aliadas en casilla abierta crean un escudo. Un rival solo puede comer esa casilla si llega con igual o mayor número de fichas (<strong className="text-white">myCount &gt;= otherCount</strong>).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#FC734D]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#FC734D]">
              3. Comer Ficha Obligatorio (2 Secuenciales)
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              Si puedes lograr 2 capturas seguidas (uno tras otro con cada dado), ambas son obligatorias incluso existiendo opción doble; también cuentan las capturas desbloqueadas tras mover el primer dado. Evitarla —incluso huyendo al camino de color— devuelve la ficha a base, con aviso en las 3 primeras partidas y 2 salvamentos por anuncio desde la 4.ª.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#0297DE]">
              4. Salas Privadas, Voz y 5 Jugadores en Vivo
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              Juega la pista clásica de 4 jugadores (52 casillas externas, con duelo 1v1 integrado) o entra al tablero pentagonal <strong className="text-white">5-Way de 5 jugadores</strong> (64 casillas externas, 70 pasos totales) con voz WebRTC en vivo en 5-Way, notas de voz y susurros privados en 4-Way.
            </p>
          </div>
        </div>
      </section>

      {/* Tabla Comparativa */}
      <section className="mb-14 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl">
        <h2 className="text-2xl sm:text-3xl font-black font-['Chakra_Petch'] text-white uppercase mb-6 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-[#FC734D]" />
          <span>Parchís Tradicional vs Ludo Dethroned 5-Way y 4-Way</span>
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-[#0297DE]/35 bg-[#05121d]/80">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#02070A]/95 border-b border-[#0297DE]/35 font-['Chakra_Petch'] text-white uppercase text-xs sm:text-sm">
                <th className="p-4 font-black">Característica</th>
                <th className="p-4 font-black text-slate-300">Parchís Clásico / Apps Móviles</th>
                <th className="p-4 font-black text-[#FC734D]">Ludo Dethroned 3D (Navegador)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0297DE]/20 font-['Outfit']">
              <tr>
                <td className="p-4 font-black text-white">Jugadores por Mesa</td>
                <td className="p-4 text-slate-300">2 o 4 jugadores máximo</td>
                <td className="p-4 font-bold text-[#FC734D]">5-Way (5 jugadores) y 4-Way (4J + duelo 2-Way 1v1)</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Salida y Doble 6</td>
                <td className="p-4 text-slate-300">Anulación al tercer doble seguido</td>
                <td className="p-4 font-bold text-[#FC734D]">Un 6 saca ficha a Salida segura; Doble 6 ilimitado</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Rescate Lucky 7</td>
                <td className="p-4 text-slate-300">No existe</td>
                <td className="p-4 font-bold text-[#0297DE]">Con 0 en pista y ≥1 en base, sumar 7 pasa a 6+6 + Turno Extra</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Meta Central</td>
                <td className="p-4 text-slate-300">Entrada fija estándar</td>
                <td className="p-4 font-bold text-[#FC734D]">Decisión &ldquo;Gul or Pass?&rdquo; para frenar o rematar al líder</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Acceso y Idioma</td>
                <td className="p-4 text-slate-300">Requiere instalar APK/App</td>
                <td className="p-4 font-bold text-[#0297DE]">Juego 3D instantáneo sin descargas y 20 idiomas</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono font-bold text-slate-200">
          <div className="p-3.5 rounded-xl bg-[#05121d]/85 border border-[#0297DE]/30 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0297DE] shrink-0" />
            <span>Sin Descargas — Juega con Enlace de Sala</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#05121d]/85 border border-[#0297DE]/30 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#FC734D] shrink-0" />
            <span>Mesas de 2, 4 y hasta 5 Jugadores</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#05121d]/85 border border-[#0297DE]/30 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0297DE] shrink-0" />
            <span>Estrella Dorada (4 tiradas + Ad) + Reloj</span>
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/parchis-online-dos-dados" />
    </div>
  );
};
