import { multiply, divide } from './math.tools.js'

export const tools = [multiply, divide]

export const toolsByName = Object.fromEntries(
  tools.map((tool) => [tool.name, tool])
)
