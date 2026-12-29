// German lines spoken by Level Zero (alphabet and tongue twisters).
import alphabet from '../foundations/alphabet.js'
import twisters from '../foundations/twisters.js'
import twisterPractice from '../foundations/twisterPractice.js'

export default [
  ...alphabet.letters.map((l) => ({ text: l.say, style: 'letter', track: 'foundations' })),
  ...alphabet.letters.map((l) => ({ text: l.example.de, style: 'word', track: 'foundations' })),
  ...(alphabet.spelling?.examples ?? []).map((e) => ({ text: e.de, style: 'sentence', track: 'foundations' })),
  ...twisters.items.flatMap((t) => [
    { text: t.de, style: 'twister', track: 'foundations' },
    ...(twisterPractice[t.id]?.buildSteps ?? []).map((s) => ({ text: s, style: 'twister', track: 'foundations' })),
    ...(twisterPractice[t.id]?.transfer ?? []).map((s) => ({ text: s, style: 'sentence', track: 'foundations' })),
  ]),
]
