import { tool } from '@langchain/core/tools'
import { z } from 'zod'

export const multiply = tool(
  async ({ a, b }) => a * b,
  {
    name: 'multiply',
    description: 'Multiply two numbers',
    schema: z.object({
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    }),
  }
)

export const divide = tool(
  async ({ a, b }) => {
    if (b === 0) throw new Error('Cannot divide by zero')
    return a / b
  },
  {
    name: 'divide',
    description: 'Divide the first number by the second number',
    schema: z.object({
      a: z.number().describe('Numerator'),
      b: z.number().describe('Denominator'),
    }),
  }
)
