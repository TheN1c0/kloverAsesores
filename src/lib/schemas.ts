import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'El nombre es requerido.' }),
  company: z.string().min(2, { message: 'El nombre de la empresa es requerido.' }),
  email: z.string().email({ message: 'Por favor, ingrese un correo electrónico válido.' }),
  phone: z.string().optional(),
  service: z.string({ required_error: 'Por favor, seleccione un servicio.' }),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres.' }),
});
