// saathi: German letter names (spoken with the German voice) and their IPA.
import alphabetContent from '../content/foundations/alphabet.js'

const IPA = {
  A: 'aː', B: 'beː', C: 'tseː', D: 'deː', E: 'eː', F: 'ɛf', G: 'ɡeː', H: 'haː', I: 'iː', J: 'jɔt',
  K: 'kaː', L: 'ɛl', M: 'ɛm', N: 'ɛn', O: 'oː', P: 'peː', Q: 'kuː', R: 'ɛʁ', S: 'ɛs', T: 'teː',
  U: 'uː', V: 'faʊ̯', W: 'veː', X: 'ɪks', Y: 'ˈʏpsilɔn', Z: 'tsɛt', Ä: 'ɛː', Ö: 'øː', Ü: 'yː', ẞ: 'ɛsˈtsɛt',
}

const byLetter = Object.fromEntries(alphabetContent.letters.map((l) => [l.letter === 'ß' ? 'ẞ' : l.letter, l]))

export const germanLetterName = (letter) => {
  const key = letter === 'ß' ? 'ẞ' : letter.toUpperCase() === 'SS' ? 'ẞ' : letter.toUpperCase()
  return byLetter[key]?.say ?? key
}
export const germanLetterIpa = (letter) => IPA[letter === 'ß' ? 'ẞ' : letter.toUpperCase()] ?? ''
export const germanLetterInfo = (letter) => byLetter[letter === 'ß' ? 'ẞ' : letter.toUpperCase()] ?? null
export const germanLetterNames = alphabetContent.letters.map((l) => l.say)
