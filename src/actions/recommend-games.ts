
'use server';

import { recommendThemedGames } from "@/ai/flows/recommend-themed-games";
import { z } from "zod";

const schema = z.object({
  history: z.string().min(10, { message: "Please describe your play history." }),
});

export async function getRecommendedGames(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      errors: validatedFields.error.flatten().fieldErrors,
      recommendedThemes: [],
    };
  }
  
  try {
    const result = await recommendThemedGames({ userPlayHistory: validatedFields.data.history });
    if (result && result.recommendedThemes) {
      return { message: 'Success!', recommendedThemes: result.recommendedThemes, errors: {} };
    }
    return { message: 'Could not get recommendations.', recommendedThemes: [], errors: {} };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while fetching recommendations.', recommendedThemes: [], errors: {} };
  }
}
