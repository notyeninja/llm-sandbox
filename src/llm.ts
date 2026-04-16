import { openai, openAIInstructions } from "./openai-model.ts"

export interface llmMessageInput {
    messages: any
}

export const runLLM = async (input: llmMessageInput) => {
    const response = await openai.responses.create({
        model: 'gpt-3.5-turbo',
        store: false,
        instructions: openAIInstructions,
        input: Array.isArray(input.messages) ? [...input.messages] : input.messages
    })

    return response.output_text
}