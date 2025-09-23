"use server";

import { z } from "zod";
import { recommendOffers } from "@/ai/flows/ai-offer-recommendation";

const contactSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, insira um email válido." }),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
});

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function sendContactMessage(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Falha ao enviar mensagem. Verifique os erros.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate sending the message
  console.log("Nova mensagem de contato:", validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { message: "Mensagem enviada com sucesso! Agradecemos o seu contato." };
}

const recommendationSchema = z.object({
  browsingHistory: z.string().min(1, 'Required'),
  userPreferences: z.string().min(1, 'Required'),
});

export type RecommendationState = {
  recommendations: string[];
  message: string;
};

export async function getRecommendations(prevState: RecommendationState, formData: FormData): Promise<RecommendationState> {
  const parsed = recommendationSchema.safeParse({
    browsingHistory: formData.get('browsingHistory'),
    userPreferences: formData.get('userPreferences'),
  });

  if (!parsed.success) {
    return { recommendations: [], message: 'Por favor, preencha ambos os campos.' };
  }
  
  try {
    const result = await recommendOffers(parsed.data);
    if (result.recommendedOffers && result.recommendedOffers.length > 0) {
      return { recommendations: result.recommendedOffers, message: '' };
    }
    return { recommendations: [], message: 'Nenhuma recomendação encontrada.' };
  } catch (error) {
    console.error(error);
    return { recommendations: [], message: 'Ocorreu um erro ao buscar recomendações.' };
  }
}
