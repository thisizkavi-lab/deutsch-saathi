// German lines spoken by the Vocabulary course (40 topics: headwords + 3D flip spoken backs).
import { germanVocabularyLines } from '../vocabulary/german.js'
import { usageBatch as u01 } from '../vocabulary/usage/batch01.js'
import { usageBatch as u02 } from '../vocabulary/usage/batch02.js'
import { usageBatch as u03 } from '../vocabulary/usage/batch03.js'
import { usageBatch as u04 } from '../vocabulary/usage/batch04.js'
import { usageBatch as u05 } from '../vocabulary/usage/batch05.js'
import { usageBatch as u06 } from '../vocabulary/usage/batch06.js'
import { usageBatch as u07 } from '../vocabulary/usage/batch07.js'
import { usageBatch as u08 } from '../vocabulary/usage/batch08.js'

const usageSentences = [u01, u02, u03, u04, u05, u06, u07, u08].flatMap((batch) =>
  Object.values(batch).flatMap((topic) =>
    Object.values(topic)
      .map((u) => u?.de)
      .filter(Boolean),
  ),
)

export default [
  ...germanVocabularyLines.map((text) => ({ text, style: 'word', track: 'vocab' })),
  ...usageSentences.map((text) => ({ text, style: 'sentence', track: 'vocab' })),
]
