'use client';

import Link from 'next/link';
import { useActionState, useEffect, useRef, useState } from 'react';
import { enviarConsulta } from '@/app/acciones';
import { contacto } from '@/content/landing';
import { PRUEBA } from '@/content/productos';
import { type CampoConsulta, estadoInicial } from '@/lib/consulta';
import { Icono } from './Icono';

// Los campos son una línea, no una caja (clase campo-linea, en globals.css).
const estiloCampo = 'campo-linea';

/**
 * El formulario del cierre.
 *
 * Con `prueba` (el nombre de una plataforma) es el pedido de prueba gratis:
 * mismos campos y mismo guardado, con otras palabras y el asunto
 * "Prueba gratis · Plataforma" adelante del mensaje.
 */
export function FormularioConsulta({ asunto: asuntoDeLaPagina = '', prueba }: { asunto?: string; prueba?: string }) {
  const [estado, accion, enviando] = useActionState(enviarConsulta, estadoInicial);
  const inicio = useRef<HTMLInputElement>(null);
  // Por qué servicio escriben. En una página de servicio ya se sabe; en la
  // portada lo dice el botón que tocaron ("Quiero esto" lleva data-asunto).
  const [asunto, setAsunto] = useState(prueba ? `Prueba gratis · ${prueba}` : asuntoDeLaPagina);

  useEffect(() => {
    const alTocar = (e: MouseEvent) => {
      const boton = (e.target as Element | null)?.closest?.('[data-asunto]');
      const elegido = boton?.getAttribute('data-asunto');
      if (elegido) setAsunto(elegido);
    };
    document.addEventListener('click', alTocar);
    return () => document.removeEventListener('click', alTocar);
  }, []);

  // Marca cuándo se abrió el formulario: un envío instantáneo es de un robot.
  useEffect(() => {
    if (inicio.current) inicio.current.value = String(Date.now());
  }, []);

  if (estado.estado === 'ok') {
    return (
      <div role="status" className="flex flex-col gap-4 border-t border-texto/20 pt-8">
        <p className="font-display text-titulo-3 font-medium tracking-tight text-texto">
          {prueba ? PRUEBA.cierre.recibido : 'Recibimos tu consulta.'}
        </p>
        <p className="text-lectura text-texto-2">
          {prueba ? PRUEBA.cierre.recibidoTexto : 'Te respondemos en menos de 4 horas hábiles.'}
        </p>
        <a
          href={`mailto:${contacto.email}`}
          className="boton boton-secundario self-start"
        >
          O escribinos a {contacto.email}
        </a>
      </div>
    );
  }

  const error = (campo: CampoConsulta) => estado.errores?.[campo];
  const valor = (campo: CampoConsulta) => estado.valores?.[campo] ?? '';

  return (
    <form action={accion} noValidate className="flex flex-col gap-6">
      <Campo etiqueta="Nombre" nombre="nombre" error={error('nombre')}>
        <input
          id="nombre"
          name="nombre"
          autoComplete="name"
          required
          placeholder="Nombre y apellido"
          defaultValue={valor('nombre')}
          {...aria('nombre', error('nombre'))}
          className={estiloCampo}
        />
      </Campo>

      <Campo etiqueta="Empresa" nombre="empresa" opcional error={error('empresa')}>
        <input
          id="empresa"
          name="empresa"
          autoComplete="organization"
          placeholder="Nombre de tu empresa"
          defaultValue={valor('empresa')}
          {...aria('empresa', error('empresa'))}
          className={estiloCampo}
        />
      </Campo>

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo etiqueta="Teléfono" nombre="telefono" error={error('telefono')}>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="11 1234-5678"
            defaultValue={valor('telefono')}
            {...aria('telefono', error('telefono'))}
            className={estiloCampo}
          />
        </Campo>
        <Campo etiqueta="Email" nombre="email" error={error('email')}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="vos@empresa.com"
            defaultValue={valor('email')}
            {...aria('email', error('email'))}
            className={estiloCampo}
          />
        </Campo>
        <p className="-mt-3 text-chico text-texto-3 sm:col-span-2">Con uno de los dos alcanza.</p>
      </div>

      <Campo etiqueta={prueba ? PRUEBA.cierre.campo : 'Qué querés resolver'} nombre="mensaje" error={error('mensaje')}>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={3}
          required
          placeholder={prueba ? PRUEBA.cierre.ayuda : 'Contalo como se lo contarías a un colega.'}
          defaultValue={valor('mensaje')}
          {...aria('mensaje', error('mensaje'))}
          className={`${estiloCampo} resize-y`}
        />
      </Campo>

      {/* Trampa para robots: oculta para las personas y para los lectores de pantalla. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          No completar
          <input name="sitio_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={inicio} type="hidden" name="inicio" defaultValue="" />
      <input type="hidden" name="asunto" value={asunto} readOnly />

      {estado.estado === 'error' && estado.mensaje && (
        <p role="alert" className="border border-error/50 px-4 py-3 text-chico font-semibold text-error">
          {estado.mensaje}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="boton boton-primario self-start disabled:opacity-60"
      >
        {enviando ? 'Enviando…' : prueba ? PRUEBA.cierre.enviar : 'Enviar consulta'}
        {!enviando && <Icono nombre="flecha" className="size-4" />}
      </button>

      <p className="text-chico text-texto-3">
        Usamos tus datos solo para responderte.{' '}
        <Link href="/privacidad" className="underline underline-offset-2 hover:text-marca-2">
          Política de privacidad
        </Link>
        .
      </p>
    </form>
  );
}

function aria(campo: CampoConsulta, error?: string) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${campo}-error` : undefined,
  };
}

function Campo({
  etiqueta,
  nombre,
  opcional,
  error,
  children,
}: {
  etiqueta: string;
  nombre: CampoConsulta;
  opcional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={nombre} className="rotulo !text-texto-3">
        {etiqueta} {opcional && <span className="normal-case tracking-normal">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${nombre}-error`} className="mt-1.5 text-chico text-error">
          {error}
        </p>
      )}
    </div>
  );
}
