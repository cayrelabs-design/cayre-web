'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import { iniciarChat } from '@/app/acciones';
import { type Contacto, MAX_NOMBRE, esquemaContacto } from '@/lib/agente/contacto';
import { MAX_CARACTERES, MAX_CARACTERES_AGENTE, MAX_TURNOS } from '@/lib/agente/limites';

/**
 * La conversación con el asesor de Valtus: un agente de inteligencia
 * artificial que atiende como un ejecutivo comercial.
 *
 * Tiene dos momentos:
 *
 *  1. La presentación. Antes de empezar pide el nombre y un teléfono
 *     (decisión del dueño, 7/12/2026). El contacto se guarda en ese momento.
 *  2. La charla. El asesor entiende qué necesita el visitante, le cuenta cómo
 *     lo resuelve Valtus y busca dejarle pedida una reunión con una persona.
 *
 * Se usa en dos lugares con el mismo comportamiento: la sección de la portada
 * (`Asesor.tsx`) y la ventana flotante del resto del sitio (`ChatDelAgente.tsx`).
 *
 * La conversación vive solo en esta pestaña. Cada mensaje viaja a /api/agente,
 * que es quien habla con la inteligencia artificial (la clave nunca llega al
 * navegador).
 */
type Mensaje = { rol: 'visitante' | 'agente'; texto: string };

// Los saludos son textos fijos: abrir el chat no gasta nada.
const PRESENTACION =
  'Hola, soy el asesor de Valtus, una inteligencia artificial. Para empezar, ¿cómo te llamás y a qué número te puede llamar un ejecutivo del equipo?';
const saludo = (nombre: string) =>
  `Un gusto, ${nombre.split(/\s+/)[0]}. Contame qué vende tu empresa y qué te está complicando hoy, y te digo cómo lo resolvemos.`;

// Para el que no sabe por dónde empezar: un toque y ya está conversando.
const ATAJOS = ['Quiero vender más por internet', 'Necesito ordenar stock, caja y ventas', 'Quiero que una IA atienda mi WhatsApp', '¿Qué hace Valtus?'];

const DEGRADADO = 'linear-gradient(90deg, #1089c6, #4fb4ee)';
// En el teléfono los campos van a 16 px: con menos, el iPhone agranda la
// pantalla al tocarlos.
const CAMPO =
  'h-11 w-full min-w-0 rounded-xl border border-white/12 bg-white/[0.06] px-3.5 text-base text-white outline-none placeholder:text-texto-3 focus:border-marca-2 sm:text-[0.9375rem]';

export function Conversacion({
  whatsapp,
  alCerrar,
  enfocar = false,
}: {
  whatsapp: string | null;
  /** Si se pasa, el encabezado muestra el botón de cerrar (la ventana flotante). */
  alCerrar?: () => void;
  /** Lleva el cursor al primer campo al aparecer (la ventana flotante). */
  enfocar?: boolean;
}) {
  const [contacto, setContacto] = useState<Contacto | null>(null);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [borrador, setBorrador] = useState('');
  const [esperando, setEsperando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [reunion, setReunion] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);

  const turnos = mensajes.filter((m) => m.rol === 'visitante').length;
  const llegoAlTope = turnos >= MAX_TURNOS;

  // Baja solo la caja de mensajes, nunca la página: en la portada el chat
  // está en medio del recorrido y no tiene que arrastrar al visitante.
  // Antes de la presentación no baja: lo primero que se lee es el saludo.
  useEffect(() => {
    const c = caja.current;
    if (c && contacto) c.scrollTop = c.scrollHeight;
  }, [mensajes, esperando, contacto, reunion, aviso]);

  useEffect(() => {
    if (contacto && (enfocar || mensajes.length > 0)) campo.current?.focus({ preventScroll: true });
  }, [contacto, enfocar, mensajes.length]);

  async function mandar(texto: string) {
    if (!contacto || !texto || esperando || llegoAlTope) return;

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
          contacto,
          reunionAnotada: reunion,
          mensajes: siguientes.map((m) => (m.rol === 'agente' ? { ...m, texto: m.texto.slice(0, MAX_CARACTERES_AGENTE) } : m)),
        }),
      });
      const datos: { texto?: string; mensaje?: string; reunion?: boolean } | null = await respuesta.json().catch(() => null);
      if (!respuesta.ok || !datos?.texto) throw new Error(datos?.mensaje ?? '');
      setMensajes([...siguientes, { rol: 'agente', texto: datos.texto }]);
      if (datos.reunion) setReunion(true);
    } catch (error) {
      // No se pierde lo que escribió: vuelve al campo para reintentar.
      setMensajes(previos);
      setBorrador(texto);
      setAviso((error instanceof Error && error.message) || 'No pude contestar. Probá de nuevo o seguí por WhatsApp.');
    } finally {
      setEsperando(false);
    }
  }

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    void mandar(borrador.trim());
  }

  return (
    <div className="noche flex h-full min-h-0 flex-col bg-superficie text-white">
      <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="relative grid size-9 flex-none place-items-center rounded-full text-white" style={{ background: DEGRADADO }}>
          <Chispa className="size-5" />
          <i className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-superficie bg-ok" aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 leading-tight">
          <b className="block text-[0.9375rem] font-semibold">Asesor de Valtus</b>
          <span className="text-xs text-texto-2">Inteligencia artificial · responde al momento</span>
        </p>
        {alCerrar && (
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar el chat"
            className="grid size-9 flex-none place-items-center rounded-full text-texto-2 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </header>

      <div ref={caja} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
        <div className="flex flex-col gap-2.5">
          <Burbuja rol="agente">{PRESENTACION}</Burbuja>

          {!contacto ? (
            <Presentacion alEmpezar={setContacto} enfocar={enfocar} />
          ) : (
            <>
              <Burbuja rol="visitante">{`${contacto.nombre} · ${contacto.telefono}`}</Burbuja>
              <Burbuja rol="agente">{saludo(contacto.nombre)}</Burbuja>
              {mensajes.length === 0 && !esperando && (
                <div className="mt-1 flex flex-wrap gap-2">
                  {ATAJOS.map((atajo) => (
                    <button
                      key={atajo}
                      type="button"
                      onClick={() => void mandar(atajo)}
                      className="rounded-full border border-marca-2/40 px-3 py-1.5 text-left text-[0.8125rem] leading-snug font-medium text-marca-3 transition-colors hover:border-marca-2 hover:bg-marca-2/10 hover:text-white"
                    >
                      {atajo}
                    </button>
                  ))}
                </div>
              )}
              {mensajes.map((m, i) => (
                <Burbuja key={i} rol={m.rol}>
                  {m.texto}
                </Burbuja>
              ))}
              {esperando && (
                <p className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-white/[0.07] px-3.5 py-3" aria-label="El asesor está escribiendo">
                  {[0, 1, 2].map((i) => (
                    <i key={i} className="size-1.5 animate-pulse rounded-full bg-texto-2" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </p>
              )}
              {reunion && (
                <p className="flex items-start gap-2 rounded-xl border border-ok/30 bg-ok/10 px-3 py-2 text-[0.8125rem] leading-snug text-[#8fe7bd]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-3.5 flex-none" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span>
                    Reunión pedida. Un ejecutivo de Valtus te va a contactar al <b className="font-semibold text-white">{contacto.telefono}</b> para confirmar el horario.
                  </span>
                </p>
              )}
              {aviso && <p className="rounded-xl border border-alerta/30 bg-alerta/10 px-3 py-2 text-[0.8125rem] leading-snug text-[#f8c365]">{aviso}</p>}
              {llegoAlTope && !esperando && (
                <p className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[0.8125rem] leading-snug text-texto-2">
                  Hasta acá llega esta conversación. Para seguir, escribinos por WhatsApp y te atiende una persona del equipo.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <footer className="border-t border-white/10 px-3 pt-3 pb-2.5">
        {contacto && (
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
              className="h-11 min-w-0 flex-1 rounded-full border border-white/12 bg-white/[0.06] px-4 text-base text-white outline-none sm:text-[0.9375rem] placeholder:text-texto-3 focus:border-marca-2 disabled:opacity-50"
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
        )}
        <p className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 text-[0.6875rem] leading-snug text-texto-3 ${contacto ? 'mt-2' : ''}`}>
          <span>Te atiende una inteligencia artificial. No compartas datos sensibles.</span>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-marca-2 hover:text-white">
              Seguir por WhatsApp
            </a>
          )}
        </p>
      </footer>
    </div>
  );
}

/** El primer paso: nombre y teléfono. Sin esto la conversación no empieza. */
function Presentacion({ alEmpezar, enfocar }: { alEmpezar: (c: Contacto) => void; enfocar: boolean }) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [trampa, setTrampa] = useState('');
  const [errores, setErrores] = useState<{ nombre?: string; telefono?: string }>({});
  const [enviando, setEnviando] = useState(false);
  const inicio = useRef(0);
  const primero = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inicio.current = Date.now();
    if (enfocar) primero.current?.focus({ preventScroll: true });
  }, [enfocar]);

  async function empezar(evento: FormEvent) {
    evento.preventDefault();
    if (enviando) return;

    const leido = esquemaContacto.safeParse({ nombre, telefono });
    if (!leido.success) {
      const nuevos: { nombre?: string; telefono?: string } = {};
      for (const problema of leido.error.issues) {
        const c = problema.path[0];
        if ((c === 'nombre' || c === 'telefono') && !nuevos[c]) nuevos[c] = problema.message;
      }
      setErrores(nuevos);
      return;
    }

    setErrores({});
    setEnviando(true);
    try {
      const resultado = await iniciarChat({ ...leido.data, sitio_web: trampa, inicio: inicio.current });
      if (!resultado.ok) {
        setErrores(resultado.errores);
        return;
      }
    } catch {
      // Si el aviso al servidor falla, la conversación empieza igual: los
      // datos viajan de nuevo con cada mensaje y con el pedido de reunión.
    } finally {
      setEnviando(false);
    }
    alEmpezar(leido.data);
  }

  return (
    <form onSubmit={empezar} noValidate className="mt-1 flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-texto-2">Tu nombre</span>
        <input
          ref={primero}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          maxLength={MAX_NOMBRE}
          autoComplete="name"
          placeholder="Nombre y apellido"
          aria-invalid={errores.nombre ? true : undefined}
          className={CAMPO}
        />
        {errores.nombre && <span className="mt-1 block text-xs text-[#f8c365]">{errores.nombre}</span>}
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-texto-2">Tu teléfono o WhatsApp</span>
        <input
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          maxLength={30}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="11 2345-6789"
          aria-invalid={errores.telefono ? true : undefined}
          className={CAMPO}
        />
        {errores.telefono && <span className="mt-1 block text-xs text-[#f8c365]">{errores.telefono}</span>}
      </label>
      {/* Trampa para robots: una persona no ve ni completa este campo. */}
      <input
        value={trampa}
        onChange={(e) => setTrampa(e.target.value)}
        name="sitio_web"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />
      <button
        type="submit"
        disabled={enviando}
        className="mt-0.5 flex h-11 items-center justify-center gap-2 rounded-full text-[0.9375rem] font-semibold text-white transition-opacity disabled:opacity-60"
        style={{ background: DEGRADADO }}
      >
        {enviando ? 'Un momento…' : 'Empezar la conversación'}
      </button>
      <p className="text-[0.6875rem] leading-snug text-texto-3">Usamos tus datos solo para responderte esta consulta.</p>
    </form>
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

export function Chispa({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5l2.1 6.2a2 2 0 001.2 1.2l6.2 2.1-6.2 2.1a2 2 0 00-1.2 1.2L12 21.5l-2.1-6.2a2 2 0 00-1.2-1.2L2.5 12l6.2-2.1a2 2 0 001.2-1.2L12 2.5z" />
    </svg>
  );
}
