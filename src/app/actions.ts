
'use server';

import { z } from 'zod';
import { contactFormSchema } from '@/lib/schemas';

export type FormState = {
  message: string;
  success: boolean;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = contactFormSchema.safeParse({
    name: formData.get('name'),
    company: formData.get('company'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    service: formData.get('service'),
    message: formData.get('message'),
  });

  if (!parsed.success) {
    // A more detailed error message could be constructed from parsed.error.errors
    return {
      success: false,
      message: 'Datos inválidos. Por favor, revise el formulario e inténtelo de nuevo.',
    };
  }

  // In a real app, you would send an email or save to a database here.
  // For this example, we'll just log the data and simulate a successful submission.
  console.log('New contact form submission:', parsed.data);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    message: '¡Solicitud enviada con éxito! Nos pondremos en contacto con usted a la brevedad.',
  };
}
