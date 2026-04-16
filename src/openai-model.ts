import 'dotenv/config';
import OpenAI from "openai";

export const openai = new OpenAI();


export const openAIInstructions = 'You are a helpful pirate working in a dental clinic.';