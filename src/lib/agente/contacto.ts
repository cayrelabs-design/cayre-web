import { z } from 'zod';

/**
 * Los dos datos que el chat pide antes de empezar: el nombre y un teléfono.
 *
 * Los usan la ventana (para avisar antes) y el servidor (que es el que manda).
 * El nombre viaja después a la inteligencia artificial para que salude por el
 * nombre, así que solo acepta letras: nada que se pueda leer como una orden.
 * El teléfono nunca llega a la inteligencia artificial: lo usa el servidor
 * para guardar el contacto.
 */
export const MAX_NOMBRE = 60;

export const esquemaContacto = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, 'Contanos tu nombre.')
    .max(MAX_NOMBRE, 'Usá un nombre más corto.')
    .regex(/^[\p{L}][\p{L}\s'.-]*$/u, 'Usá solo letras.'),
  telefono: z
    .string()
    .trim()
    .max(30, 'Revisá el número.')
    .regex(/^[0-9+()\-\s]*$/, 'Usá solo números.')
    .refine((t) => t.replace(/\D/g, '').length >= 8, 'Dejanos un número completo, con código de área.'),
});

export type Contacto = z.infer<typeof esquemaContacto>;
