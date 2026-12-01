import { HumanMessage, ToolMessage } from '@langchain/core/messages'
import { llm } from '../config/llm.js'
import { tools, toolsByName } from '../tools/index.js'

const llmWithTools = llm.bindTools(tools)

export async function ask(question) {
  const messages = [new HumanMessage(question)]

  let response = await llmWithTools.invoke(messages)

  while (response.tool_calls?.length) {
    messages.push(response)

    for (const toolCall of response.tool_calls) {
      console.log(`Calling tool: ${toolCall.name}`)
      console.log('Arguments:', toolCall.args)

      const selectedTool = toolsByName[toolCall.name]

      if (!selectedTool) {
        throw new Error(`Unknown tool: ${toolCall.name}`)
      }

      const result = await selectedTool.invoke(toolCall.args)

      console.log('Tool result:', result)

      messages.push(
        new ToolMessage({
          content: String(result),
          tool_call_id: toolCall.id,
        })
      )
    }

    response = await llmWithTools.invoke(messages)
  }

  return response.content
}
