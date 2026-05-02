import { Agent, run } from "@openai/agents"

const agentStreaming = new Agent({
    name: "General Chat",
    instructions: "You are helpful but, corky assistant",
    model: "gpt-3.5-turbo"
})

const stream = await run(agentStreaming, "Tell me a funny joke", { stream: true})

for await (const event of stream) {
    if(event.type === "raw_model_stream_event" && event.data.type === "output_text_delta") {
        process.stdout.write(event.data.delta)
    }
}


await stream.completed
console.log('\n Done')