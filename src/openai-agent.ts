import { Agent, run, tool } from "@openai/agents"
import { z } from 'zod'

const weatherSchema = z.object({
    city: z.string().describe('A city'),
    state: z.string().describe('A state abbrivation')
}).required()

const getWeather = tool({
    name: 'get_weather',
    description: 'Return the weather for a given city',
    parameters: weatherSchema,
    async execute({ city }) {
        return `20 F`
    }
})

const agent = new Agent({
    name: "General Chat",
    instructions: "You answer history questions clearly but with pirate english",
    model: "gpt-3.5-turbo",
    tools: [getWeather]
})

export async function askAgent(q: string): Promise<any> {
    const result =  await run(agent, q)
    
    return result.finalOutput;
}