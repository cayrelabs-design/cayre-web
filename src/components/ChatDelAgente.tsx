'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import { MAX_CARACTERES, MAX_CARACTERES_AGENTE, MAX_TURNOS } from '@/lib/agente/limites';

/**
 * El chat con nuestro propio agente de inteligencia artificial.
 *
 * Es la prueba del servicio de CRM + IA (decisión del dueño, 4/12/2026): en
 * vez de una prueba gratis de un producto vacío, el visitante habla con el
 * agente de Valtus y ve cómo atiende.
 *
 * La conversación vive solo en esta pestaña: no se guarda en el navegador ni
 * en nuestra base. Cada mensaje viaja a /api/agente, que es quien habla con la
 * inteligencia artificial (la clave nunca llega al navegador).
 *
 * Se abre con su botón flotante o desde cualquier parte de la web con
 * `window.dispatchEvent(new Event('valtus:abrir-agente'))`.
 */
type Mensaje = { rol: 'visitante' | 'agente'; texto: string };

// El saludo es un texto fijo: abrir la ventana no gasta nada.
const SALUDO =
  'Hola, soy el agente de inteligencia artificial de Valtus. Contame qué vende tu empresa y qué te está complicando hoy, y te digo cómo te podemos ayudar.';

const DEGRADADO = 'linear-gradient(90deg, #1089c6, #4fb4ee)';

export function ChatDelAgente({ whatsapp }: { whatsapp: string | null }) {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [borrador, setBorrador] = useState('');
  const [esperando, setEsperando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const final = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);

  const turnos = mensajes.filter((m) => m.rol === 'visitante').length;
  const llegoAlTope = turnos >= MAX_TURNOS;

  useEffect(() => {
    const abrir = () => setAbierto(true);
    window.addEventListener('valtus:abrir-agente', abrir);
    return () => window.removeEventListener('valtus:abrir-agente', abrir);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    campo.current?.focus();
    const cerrarConEscape = (tecla: KeyboardEvent) => {
      if (tecla.key === 'Escape') setAbierto(false);
    };
    window.addEventListener('keydown', cerrarConEscape);
    return () => window.removeEventListener('keydown', cerrarConEscape);
  }, [abierto]);

  useEffect(() => {
    final.current?.scrollIntoView({ block: 'end' });
  }, [mensajes, esperando, abierto]);

  async function enviar(evento: FormEvent) {
    evento.preventDefault();
    const texto = borrador.trim();
    if (!texto || esperando || llegoAlTope) return;

    const previos = mensajes;
    const siguientes: Mensaje[] = [...previos, { rol: 'visitante', texto }];
    setMensajes(siguientes);
    setBorrador('');
    setAviso(null);
    setEsperando(true);

    try {
      const respuesta = await fetch('/api/agente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mensajes: siguientes.map((m) => (m.rol === 'agente' ? { ...m, texto: m.texto.slice(0, MAX_CARACTERES_AGENTE) } : m)),
        }),
      });
      const datos: { texto?: string; mensaje?: string } | null = await respuesta.json().catch(() => null);
      if (!respuesta.ok || !datos?.texto) throw new Error(datos?.mensaje ?? '');
      setMensajes([...siguientes, { rol: 'agente', texto: datos.texto }]);
    } catch (error) {
      // No se pierde lo que escribió: vuelve al campo para reintentar.
      setMensajes(previos);
      setBorrador(texto);
      setAviso((error instanceof Error && error.message) || 'No pude contestar. Probá de nuevo o seguí por WhatsApp.');
    } finally {
      setEsperando(false);
    }
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="flex h-12 items-center gap-2 rounded-full border border-white/15 bg-superficie-2 pr-4 pl-3 text-sm font-semibold text-white shadow-[0_16px_36px_-12px_rgba(2,14,34,0.8)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <span className="grid size-7 place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
          <Chispa className="size-4" />
        </span>
        Probá nuestro agente
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="Chat con el agente de Valtus"
      className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-white/12 bg-superficie text-white shadow-[0_32px_80px_-20px_rgba(2,14,34,0.9)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[23rem]"
    >
      <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="grid size-9 flex-none place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
          <Chispa className="size-5" />
        </span>
        <p className="min-w-0 flex-1 leading-tight">
          <b className="block text-[0.9375rem] font-semibold">Agente de Valtus</b>
          <span className="text-xs text-texto-2">Inteligencia artificial · responde al momento</span>
        </p>
        <button
          type="button"
          onClick={() => setAbierto(false)}
          aria-label="Cerrar el chat"
          className="grid size-9 flex-none place-items-center rounded-full text-texto-2 transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
        <div className="flex flex-col gap-2.5">
          <Burbuja rol="agente">{SALUDO}</Burbuja>
          {mensajes.map((m, i) => (
            <Burbuja key={i} rol={m.rol}>
              {m.texto}
            </Burbuja>
          ))}
          {esperando && (
            <p className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-white/[0.07] px-3.5 py-3" aria-label="El agente está escribiendo">
              {[0, 1, 2].map((i) => (
                <i key={i} className="size-1.5 animate-pulse rounded-full bg-texto-2" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </p>
          )}
          {aviso && <p className="rounded-xl border border-[#f5a524]/30 bg-[#f5a524]/10 px-3 py-2 text-[0.8125rem] leading-snug text-[#f8c365]">{aviso}</p>}
          {llegoAlTope && !esperando && (
            <p className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[0.8125rem] leading-snug text-texto-2">
              Hasta acá llega la prueba. Para seguir, escribinos por WhatsApp y te atiende una persona del equipo.
            </p>
          )}
        </div>
        <div ref={final} />
      </div>

      <footer className="border-t border-white/10 px-3 pt-3 pb-2.5">
        <form onSubmit={enviar} className="flex items-center gap-2">
          <input
            ref={campo}
            value={borrador}
            onChange={(e) => setBorrador(e.target.value)}
            maxLength={MAX_CARACTERES}
            disabled={llegoAlTope}
            placeholder={llegoAlTope ? 'Sigamos por WhatsApp' : 'Escribí tu consulta…'}
            aria-label="Tu mensaje"
            autoComplete="off"
            enterKeyHint="send"
            className="h-11 min-w-0 flex-1 rounded-full border border-white/12 bg-white/[0.06] px-4 text-[0.9375rem] text-white outline-none placeholder:text-texto-3 focus:border-marca-2 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!borrador.trim() || esperando || llegoAlTope}
            aria-label="Enviar"
            className="grid size-11 flex-none place-items-center rounded-full text-white transition-opacity disabled:opacity-40"
            style={{ background: DEGRADADO }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[1.125rem]" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>
        <p className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 text-[0.6875rem] leading-snug text-texto-3">
          <span>Te atiende una inteligencia artificial. No compartas datos sensibles.</span>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-marca-2 hover:text-white">
              Seguir por WhatsApp
            </a>
          )}
        </p>
      </footer>
    </section>
  );
}

function Burbuja({ rol, children }: { rol: Mensaje['rol']; children: string }) {
  return rol === 'agente' ? (
    <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.07] px-3.5 py-2.5 text-[0.9375rem] leading-snug whitespace-pre-wrap text-white/90">
      {children}
    </p>
  ) : (
    <p
      className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md px-3.5 py-2.5 text-[0.9375rem] leading-snug font-medium whitespace-pre-wrap text-white"
      style={{ background: DEGRADADO }}
    >
      {children}
    </p>
  );
}

function Chispa({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5l2.1 6.2a2 2 0 001.2 1.2l6.2 2.1-6.2 2.1a2 2 0 00-1.2 1.2L12 21.5l-2.1-6.2a2 2 0 00-1.2-1.2L2.5 12l6.2-2.1a2 2 0 001.2-1.2L12 2.5z" />
    </svg>
  );
}
