import { Agent,type AgentInputItem, run, tool } from "@openai/agents"
import { z } from 'zod'

let chatHistory:AgentInputItem[] = [];

const weatherSchema = z.object({
    city: z.string().describe('A city'),
    state: z.string().describe('A state abbrivation')
}).required()

const getWeather = tool({
    name: 'get_weather',
    description: 'Return the weather for a given city',
    parameters: weatherSchema,
    async execute({ city }) {
        console.log(`Inside the weather tool, city: ${city}`)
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

    const result =  await run(agent, [...chatHistory, {role: 'user', content: q}])
    chatHistory = result.history
    return result.finalOutput;
}