import 'dotenv/config'
import { ask } from './agents/tool-calling.agent.js'

async function main() {
  const result = await ask('What is 125 multiplied by 8?')

  console.log('\nFinal answer:', result)
}

main().catch(console.error)
