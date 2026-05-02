import * as readline from "node:readline/promises";
import { runLLM } from "./llm.ts";
import { askAgent } from "./openai-agent.ts";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


rl.on("close", () => {
    console.log("\nGoodbye")
    process.exit(0)
})


async function main() {
    console.log(`Chat started. Type 'exit' to quit. \n`)

    while(true) {
        const input = await rl.question(`You: `)
        const trimmed = input.trim()
        if(!trimmed) continue;
        if(trimmed.toLowerCase() === 'exit') {
            rl.close()
            break;
        }

        const response = await askAgent(input)
        console.log(`AI: ${response}`)
        console.log(`\n\n`)
    }
}

main()