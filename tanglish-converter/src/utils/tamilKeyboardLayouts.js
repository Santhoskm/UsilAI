/**
 * Tamil On-Screen & Physical Keyboard Layout Engine
 * Layouts:
 *  - typewriter: Tamil New Typewriter (visual matra reordering + all 18 consonants & vowels)
 *  - tamil99: Official Tamil Nadu Government Tamil99 layout
 *  - bamini: Classic Bamini-style key mapping outputting Tamil Unicode
 *  - phonetic: Phonetic QWERTY-to-Tamil keyboard layout
 */

const TAMIL_CONSONANTS = new Set([
  'க', 'ங', 'ச', 'ஜ', 'ஞ', 'ட', 'ண', 'த', 'ந', 'ன',
  'ப', 'ம', 'ய', 'ர', 'ற', 'ல', 'ள', 'ழ', 'வ', 'ஶ', 'ஷ', 'ஸ', 'ஹ'
])

const PULLI = '\u0BCD'

// Vowel -> Matra map when typed immediately after a Tamil consonant
const VOWEL_TO_MATRA = {
  'ஆ': 'ா',
  'இ': 'ி',
  'ஈ': 'ீ',
  'உ': 'ு',
  'ஊ': 'ூ',
  'எ': 'ெ',
  'ஏ': 'ே',
  'ஐ': 'ை',
  'ஒ': 'ொ',
  'ஓ': 'ோ',
  'ஔ': 'ௌ'
}

// Visual-order pre-base matras in Typewriter / Bamini (ெ, ே, ை typed before consonant)
const PRE_BASE_MATRAS = new Set(['ெ', 'ே', 'ை'])

export const LAYOUT_OPTIONS = [
  { id: 'typewriter', label: 'Typewriter (New)', shortDesc: 'Tamil New Typewriter (TNPSC / DOTE standard)' },
  { id: 'tamil99', label: 'Tamil99', shortDesc: 'Official Tamil Nadu Government Tamil99 layout' },
  { id: 'bamini', label: 'Bamini', shortDesc: 'Classic Bamini key positions in Tamil Unicode' },
  { id: 'phonetic', label: 'Phonetic', shortDesc: 'Intuitive English-to-Tamil phonetic keys' }
]

// Physical QWERTY rows for rendering the on-screen keyboard
export const KEYBOARD_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
]

const SHIFT_KEY_MAP = {
  '1': '!', '2': '@', '3': '#', '4': '$', '5': '%', '6': '^', '7': '&', '8': '*', '9': '(', '0': ')', '-': '_', '=': '+',
  '[': '{', ']': '}', ';': ':', "'": '"', ',': '<', '.': '>', '/': '?'
}

export function toShiftedKey(key) {
  if (SHIFT_KEY_MAP[key]) return SHIFT_KEY_MAP[key]
  if (key.length === 1 && key >= 'a' && key <= 'z') return key.toUpperCase()
  return key
}

const LAYOUT_MAPS = {
  typewriter: {
    normal: {
      '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
      q: 'ஞ', w: 'ற', e: 'ந', r: 'ச', t: 'வ', y: 'ல', u: 'ர', i: 'ை', o: 'ி', p: 'ீ', '[': 'ெ', ']': 'ே',
      a: 'ய', s: 'ள', d: 'ன', f: 'க', g: 'ப', h: 'ா', j: 'த', k: 'ம', l: 'ட', ';': '்', "'": 'ங',
      z: 'ண', x: 'ழ', c: 'ு', v: 'ூ', b: 'ொ', n: 'ோ', m: 'ௌ', ',': ',', '.': '.', '/': '/'
    },
    shift: {
      '!': '!', '@': '@', '#': '#', '$': '$', '%': '%', '^': '^', '&': '&', '*': '*', '(': '(', ')': ')', '_': '_', '+': '+',
      Q: 'ஸ', W: 'ஷ', E: 'ஜ', R: 'ஹ', T: 'க்ஷ', Y: 'ஶ்ரீ', U: 'ஊ', I: 'ஐ', O: 'ஈ', P: 'இ', '{': 'எ', '}': 'ஏ',
      A: 'அ', S: 'ஆ', D: 'இ', F: 'ஈ', G: 'உ', H: 'ஊ', J: 'ஒ', K: 'ஓ', L: 'ஔ', ':': 'ஃ', '"': '"',
      Z: 'ண்', X: 'ழ்', C: 'உ', V: 'ஊ', B: '(', N: ')', M: '?', '<': '<', '>': '>', '?': '?'
    }
  },
  tamil99: {
    normal: {
      '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
      q: 'ஆ', w: 'ஈ', e: 'ஊ', r: 'ஐ', t: 'ஏ', y: 'ள', u: 'ற', i: 'ன', o: 'ட', p: 'ண', '[': 'ச', ']': 'ஞ',
      a: 'அ', s: 'இ', d: 'உ', f: '்', g: 'எ', h: 'க', j: 'ப', k: 'ம', l: 'த', ';': 'ந', "'": 'ய',
      z: 'ஔ', x: 'ஓ', c: 'ஒ', v: 'வ', b: 'ங', n: 'ல', m: 'ர', ',': ',', '.': '.', '/': 'ழ'
    },
    shift: {
      '!': '!', '@': '@', '#': '#', '$': '$', '%': '%', '^': '^', '&': '&', '*': '*', '(': '(', ')': ')', '_': '_', '+': '+',
      Q: 'ஸ', W: 'ஷ', E: 'ஜ', R: 'ஹ', T: 'க்ஷ', Y: 'ஶ்ரீ', U: 'ற', I: 'ன', O: '[', P: ']', '{': '{', '}': '}',
      A: '௹', S: '௺', D: '௸', F: 'ஃ', G: 'எ', H: 'க', J: 'ப', K: 'ம', L: 'த', ':': ';', '"': "'",
      Z: 'ஔ', X: 'ஓ', C: 'ஒ', V: 'வ', B: 'ங', N: 'ல', M: '/', '<': '<', '>': '>', '?': '?'
    }
  },
  bamini: {
    normal: {
      '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
      q: 'ஞ', w: 'ற', e: 'ந', r: 'ச', t: 'வ', y: 'ல', u: 'ர', i: 'ை', o: 'ள', p: 'ா', '[': 'ெ', ']': 'ே',
      a: 'ய', s: 'ி', d: 'ன', f: 'க', g: 'ப', h: 'ு', j: 'த', k: 'ம', l: 'ட', ';': '்', "'": 'ங',
      z: 'ழ', x: 'ஒ', c: 'உ', v: 'எ', b: 'ண', n: 'ொ', m: 'அ', ',': 'இ', '.': '.', '/': '/'
    },
    shift: {
      '!': '!', '@': '@', '#': '#', '$': '$', '%': '%', '^': '^', '&': '&', '*': '*', '(': '(', ')': ')', '_': '_', '+': '+',
      Q: 'ஸ', W: 'ஷ', E: 'ஜ', R: 'ஹ', T: 'க்ஷ', Y: 'ஶ்ரீ', U: 'ஊ', I: 'ஐ', O: 'ள', P: 'ூ', '{': '{', '}': '}',
      A: 'ஆ', S: 'ீ', D: 'ன', F: 'க', G: 'ப', H: 'ூ', J: 'த', K: 'ம', L: 'ட', ':': 'ஃ', '"': '"',
      Z: 'ழ', X: 'ஓ', C: 'ஊ', V: 'ஏ', B: 'ண', N: 'ோ', M: 'ஆ', '<': 'ஈ', '>': '>', '?': '?'
    }
  },
  phonetic: {
    normal: {
      '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
      q: 'ஃ', w: 'வ', e: 'எ', r: 'ர', t: 'த', y: 'ய', u: 'உ', i: 'இ', o: 'ஒ', p: 'ப', '[': 'ெ', ']': 'ே',
      a: 'அ', s: 'ச', d: 'ட', f: '்', g: 'க', h: 'ஹ', j: 'ஜ', k: 'க', l: 'ல', ';': ';', "'": "'",
      z: 'ழ', x: 'க்ஷ', c: 'ச', v: 'வ', b: 'ப', n: 'ந', m: 'ம', ',': ',', '.': '.', '/': '/'
    },
    shift: {
      '!': '!', '@': '@', '#': '#', '$': '$', '%': '%', '^': '^', '&': '&', '*': '*', '(': '(', ')': ')', '_': '_', '+': '+',
      Q: 'ௌ', W: 'ை', E: 'ஏ', R: 'ற', T: 'ட', Y: 'ஞ', U: 'ஊ', I: 'ஈ', O: 'ஓ', P: 'ப', '{': 'ொ', '}': 'ோ',
      A: 'ஆ', S: 'ஷ', D: 'ட', F: '்', G: 'ங', H: 'ஃ', J: 'ஞ', K: 'க', L: 'ள', ':': ':', '"': '"',
      Z: 'ழ', X: 'ஶ', C: 'ச', V: 'வ', B: 'ப', N: 'ண', M: 'ம', '<': '<', '>': '>', '?': '?'
    }
  }
}

export function getKeyOutput(layoutId, key, shift = false) {
  const layout = LAYOUT_MAPS[layoutId] || LAYOUT_MAPS.typewriter
  if (shift) {
    const shifted = toShiftedKey(key)
    return layout.shift[shifted] ?? layout.shift[key] ?? null
  }
  return layout.normal[key] ?? null
}

/**
 * Apply a mapped character at cursor position `pos` in `text`.
 * Handles:
 *  - Tamil99 / Phonetic: typing a vowel right after a consonant converts it to its vowel sign (matra)
 *  - Typewriter / Bamini: typing pre-base matras (ெ, ே, ை) before a consonant reorders to logical Unicode
 */
export function applyTamilKey(text, pos, layoutId, rawKey, shift = false) {
  const mapped = getKeyOutput(layoutId, rawKey, shift)
  if (mapped === null) return null

  const before = text.slice(0, pos)
  const after = text.slice(pos)
  const prevChar = before.slice(-1)

  // Tamil99 & Phonetic: consonant + vowel -> consonant + matra (or inherent 'a' if 'அ')
  if ((layoutId === 'tamil99' || layoutId === 'phonetic') && TAMIL_CONSONANTS.has(prevChar)) {
    if (mapped === 'அ') {
      // Inherent 'a' is already part of the consonant in Unicode
      return { text: before + after, cursor: pos, inserted: '' }
    }
    if (VOWEL_TO_MATRA[mapped]) {
      const matra = VOWEL_TO_MATRA[mapped]
      return { text: before + matra + after, cursor: pos + matra.length, inserted: matra }
    }
  }

  // Typewriter & Bamini: visual pre-base matra (ெ, ே, ை) typed before consonant -> reorder after consonant
  if ((layoutId === 'typewriter' || layoutId === 'bamini') && PRE_BASE_MATRAS.has(prevChar) && TAMIL_CONSONANTS.has(mapped)) {
    const newBefore = before.slice(0, -1) + mapped + prevChar
    return { text: newBefore + after, cursor: newBefore.length, inserted: mapped }
  }

  return { text: before + mapped + after, cursor: pos + mapped.length, inserted: mapped }
}

/**
 * Delete character/cluster before cursor cleanly (removes pulli/matra or base char)
 */
export function applyBackspace(text, selStart, selEnd) {
  if (selStart !== selEnd) {
    return {
      text: text.slice(0, selStart) + text.slice(selEnd),
      cursor: selStart
    }
  }
  if (selStart === 0) return { text, cursor: 0 }
  return {
    text: text.slice(0, selStart - 1) + text.slice(selStart),
    cursor: selStart - 1
  }
}

export { PULLI }
