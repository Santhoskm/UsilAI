/**
 * Tamil Unicode -> Tanglish & ISO 15919 transliteration engine.
 * Supports:
 *  - 'simple': Natural phonetic Tanglish (vanakkam style)
 *  - 'iso15919': Scholarly 1-to-1 ISO 15919 transliteration
 */

const PULLI = '\u0BCD'

const INDEPENDENT_VOWELS_SIMPLE = {
  '\u0B85': 'a',    // அ
  '\u0B86': 'aa',   // ஆ
  '\u0B87': 'i',    // இ
  '\u0B88': 'ee',   // ஈ
  '\u0B89': 'u',    // உ
  '\u0B8A': 'oo',   // ஊ
  '\u0B8E': 'e',    // எ
  '\u0B8F': 'e',    // ஏ
  '\u0B90': 'ai',   // ஐ
  '\u0B92': 'o',    // ஒ
  '\u0B93': 'o',    // ஓ
  '\u0B94': 'au',   // ஔ
  '\u0B83': 'h'     // ஃ
}

const INDEPENDENT_VOWELS_ISO = {
  '\u0B85': 'a',
  '\u0B86': 'ā',
  '\u0B87': 'i',
  '\u0B88': 'ī',
  '\u0B89': 'u',
  '\u0B8A': 'ū',
  '\u0B8E': 'e',
  '\u0B8F': 'ē',
  '\u0B90': 'ai',
  '\u0B92': 'o',
  '\u0B93': 'ō',
  '\u0B94': 'au',
  '\u0B83': 'ḵ'
}

const VOWEL_SIGNS_SIMPLE = {
  '\u0BBE': 'aa', // ா
  '\u0BBF': 'i',  // ி
  '\u0BC0': 'ee', // ீ
  '\u0BC1': 'u',  // ு
  '\u0BC2': 'oo', // ூ
  '\u0BC6': 'e',  // ெ
  '\u0BC7': 'e',  // ே
  '\u0BC8': 'ai', // ை
  '\u0BCA': 'o',  // ொ
  '\u0BCB': 'o',  // ோ
  '\u0BCC': 'au'  // ௌ
}

const VOWEL_SIGNS_ISO = {
  '\u0BBE': 'ā',
  '\u0BBF': 'i',
  '\u0BC0': 'ī',
  '\u0BC1': 'u',
  '\u0BC2': 'ū',
  '\u0BC6': 'e',
  '\u0BC7': 'ē',
  '\u0BC8': 'ai',
  '\u0BCA': 'o',
  '\u0BCB': 'ō',
  '\u0BCC': 'au'
}

const CONSONANTS_ISO = {
  '\u0B95': 'k',  // க
  '\u0B99': 'ṅ',  // ங
  '\u0B9A': 'c',  // ச
  '\u0B9C': 'j',  // ஜ
  '\u0B9E': 'ñ',  // ஞ
  '\u0B9F': 'ṭ',  // ட
  '\u0BA3': 'ṇ',  // ண
  '\u0BA4': 't',  // த
  '\u0BA8': 'n',  // ந
  '\u0BA9': 'ṉ',  // ன
  '\u0BAA': 'p',  // ப
  '\u0BAE': 'm',  // ம
  '\u0BAF': 'y',  // ய
  '\u0BB0': 'r',  // ர
  '\u0BB1': 'ṟ',  // ற
  '\u0BB2': 'l',  // ல
  '\u0BB3': 'ḷ',  // ள
  '\u0BB4': 'ḻ',  // ழ
  '\u0BB5': 'v',  // வ
  '\u0BB6': 'ś',  // ஶ
  '\u0BB7': 'ṣ',  // ஷ
  '\u0BB8': 's',  // ஸ
  '\u0BB9': 'h'   // ஹ
}

const CONSONANTS_SIMPLE_BASE = {
  '\u0B95': 'k',  // க
  '\u0B99': 'ng', // ங
  '\u0B9A': 's',  // ச
  '\u0B9C': 'j',  // ஜ
  '\u0B9E': 'ny', // ஞ
  '\u0B9F': 'd',  // ட
  '\u0BA3': 'n',  // ண
  '\u0BA4': 'th', // த
  '\u0BA8': 'n',  // ந
  '\u0BA9': 'n',  // ன
  '\u0BAA': 'p',  // ப
  '\u0BAE': 'm',  // ம
  '\u0BAF': 'y',  // ய
  '\u0BB0': 'r',  // ர
  '\u0BB1': 'r',  // ற
  '\u0BB2': 'l',  // ல
  '\u0BB3': 'l',  // ள
  '\u0BB4': 'zh', // ழ
  '\u0BB5': 'v',  // வ
  '\u0BB6': 'sh', // ஶ
  '\u0BB7': 'sh', // ஷ
  '\u0BB8': 's',  // ஸ
  '\u0BB9': 'h'   // ஹ
}

const TAMIL_NUMERALS = {
  '\u0BE6': '0',
  '\u0BE7': '1',
  '\u0BE8': '2',
  '\u0BE9': '3',
  '\u0BEA': '4',
  '\u0BEB': '5',
  '\u0BEC': '6',
  '\u0BED': '7',
  '\u0BEE': '8',
  '\u0BEF': '9'
}

function isConsonant(ch) {
  return Boolean(ch && CONSONANTS_ISO[ch])
}

function isTamilChar(ch) {
  if (!ch) return false
  const code = ch.charCodeAt(0)
  return code >= 0x0B80 && code <= 0x0BFF
}

function resolveSimpleConsonant(chars, idx, prevConsonant) {
  const ch = chars[idx]
  const next = chars[idx + 1]
  const next2 = chars[idx + 2]
  const prev = chars[idx - 1]
  const atWordStart = idx === 0 || !isTamilChar(prev)

  // Special cluster: க்ஷ -> ksh
  if (ch === '\u0B95' && next === PULLI && next2 === '\u0BB7') {
    return { sound: 'ksh', advance: 2 }
  }

  // Doubled consonant with pulli (e.g., க்க -> kk, ச்ச -> ch, ட்ட -> tt, த்த -> tth, ப்ப -> pp, ற்ற -> tr)
  if (next === PULLI && next2 === ch) {
    if (ch === '\u0B9A') return { sound: 'ch', advance: 2 }
    if (ch === '\u0B9F') return { sound: 'tt', advance: 2 }
    if (ch === '\u0BA4') return { sound: 'tth', advance: 2 }
    if (ch === '\u0BB1') return { sound: 'tr', advance: 2 }
    if (ch === '\u0BB4') return { sound: 'zh', advance: 2 }
    const base = CONSONANTS_SIMPLE_BASE[ch] || ''
    return { sound: base + base, advance: 2 }
  }

  // Nasal + stop clusters
  if (ch === '\u0B99' && next === PULLI && next2 === '\u0B95') {
    return { sound: 'ng', advance: 2 } // ங்க -> ng (thangam)
  }
  if (ch === '\u0B9E' && next === PULLI && next2 === '\u0B9A') {
    return { sound: 'nj', advance: 2 } // ஞ்ச -> nj (konjam)
  }
  if (ch === '\u0BA9' && next === PULLI && next2 === '\u0BB1') {
    return { sound: 'ndr', advance: 2 } // ன்ற -> ndr (nandri)
  }
  if (ch === '\u0BA8' && next === PULLI && next2 === '\u0BA4') {
    return { sound: 'nth', advance: 2 } // ந்த -> nth (santhosham)
  }
  if (ch === '\u0BA3' && next === PULLI && next2 === '\u0B9F') {
    return { sound: 'nd', advance: 2 } // ண்ட -> nd (vandi)
  }
  if (ch === '\u0BAE' && next === PULLI && next2 === '\u0BAA') {
    return { sound: 'mb', advance: 2 } // ம்ப -> mb (kamban)
  }
  if (ch === '\u0BA9' && next === PULLI && next2 === '\u0BAA') {
    return { sound: 'nb', advance: 2 } // ன்ப -> nb (anbu)
  }
  if (ch === '\u0BA3' && next === PULLI && next2 === '\u0BAA') {
    return { sound: 'nb', advance: 2 } // ண்ப -> nb (nanban)
  }

  // Intervocalic voicing for க -> g (not at word start, not with pulli, not after another consonant+pulli)
  if (ch === '\u0B95' && !atWordStart && next !== PULLI && !prevConsonant) {
    return { sound: 'g', advance: 0 }
  }

  return { sound: CONSONANTS_SIMPLE_BASE[ch] || ch, advance: 0 }
}

/**
 * Convert Tamil Unicode text into Tanglish or ISO 15919 transliteration.
 * @param {string} input
 * @param {'simple'|'iso15919'} style
 * @returns {string}
 */
export function tamilToTanglish(input, style = 'simple') {
  if (!input || typeof input !== 'string') return ''

  const isIso = style === 'iso15919'
  const indepVowels = isIso ? INDEPENDENT_VOWELS_ISO : INDEPENDENT_VOWELS_SIMPLE
  const vowelSigns = isIso ? VOWEL_SIGNS_ISO : VOWEL_SIGNS_SIMPLE

  const chars = Array.from(input)
  let out = ''
  let prevConsonantWithPulli = false

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]

    if (TAMIL_NUMERALS[ch]) {
      out += TAMIL_NUMERALS[ch]
      prevConsonantWithPulli = false
      continue
    }

    if (indepVowels[ch]) {
      out += indepVowels[ch]
      prevConsonantWithPulli = false
      continue
    }

    if (isConsonant(ch)) {
      let consSound = ''
      let jump = 0

      if (isIso) {
        consSound = CONSONANTS_ISO[ch]
      } else {
        const resolved = resolveSimpleConsonant(chars, i, prevConsonantWithPulli)
        consSound = resolved.sound
        jump = resolved.advance
      }

      i += jump
      const after = chars[i + 1]

      if (after === PULLI) {
        out += consSound
        i += 1 // consume pulli
        prevConsonantWithPulli = true
      } else if (after && vowelSigns[after]) {
        out += consSound + vowelSigns[after]
        i += 1 // consume vowel sign
        prevConsonantWithPulli = false
      } else {
        out += consSound + 'a'
        prevConsonantWithPulli = false
      }
      continue
    }

    // Standalone vowel sign or non-Tamil character
    if (vowelSigns[ch]) {
      out += vowelSigns[ch]
    } else if (ch !== PULLI) {
      out += ch
    }
    prevConsonantWithPulli = false
  }

  return out
}
