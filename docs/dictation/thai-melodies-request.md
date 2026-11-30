# Request: melodies of Thai children's songs, as exact text notation

## Who I am and what this is for

I am an English teacher in Thailand. My grade 2 ESL classes (pupils aged 7-8) use a small
browser game. When the class spells an English word letter by letter, the game plays **one
note per letter**; when the word is finished it plays the opening of the same tune once, at
its real tempo (about 7 seconds). I already have a bank of English children's tunes (Twinkle
Twinkle, Itsy Bitsy Spider, Old MacDonald, ...). I now want to add **popular Thai children's
songs**, so the pupils recognise the tune and are pleasantly surprised.

I am not a musician and I have no sheet music. I need the **melody as exact text notation**
that a program can read. It will be checked by a person who knows the songs, so accuracy
matters more than anything else.

## The songs

Priority (these are the ones I want most):

1. อนุบาลรำลึก (Anuban Ramluek)
2. ลูกปัด (Luk Pat)
3. คนมาเลย์ (Khon Malay)
4. ไตรยางศ์ ๓ หมู่ - the Thai-language lesson song about the three consonant groups,
   from the YouTube channel KatikalaOfficial ("ThreeSoundGroup")

Also, if you know the melody reliably:

5. เพลงช้าง (Chang, the elephant song)
6. จันทร์เจ้าขา (Chan Chao Kha)
7. ค้างคาวกินกล้วย (Khang Khao Kin Kluay)
8. Up to five more very widely known Thai children's songs. Traditional / folk songs are
   preferred.

## Strict rules

1. **Accuracy over completeness.** If you do not really know a melody, or cannot find
   reliable sheet music for it, write `UNKNOWN` for that song. Do **not** invent, "approximate"
   or "reconstruct" a tune. A wrong tune is worse than no tune, because Thai children will
   notice immediately.
2. **Melody only**: one single line. No chords, no harmony, no accompaniment, no lyrics.
3. **Only the opening part**: the first 8 to 16 bars, ending at a natural phrase end. That is
   enough for about 7 to 10 seconds at the normal tempo. If a song is under copyright, give
   only this short opening excerpt (for non-commercial classroom use), not the whole song.
4. For every song say **how you got it**: (a) from published sheet music or a tutorial (give
   the URL or book), (b) from a MIDI / MusicXML / ABC file you could read, (c) from memory,
   (d) by listening. Give a **confidence**: high / medium / low.
5. If sources disagree, give the variants separately and say which is the most common.
6. Notes must be written twice, in two independent forms (ABC and note names, see below).
   The two forms must say exactly the same thing. Check them against each other before you
   answer.

## Output format (please follow it exactly, one block per song)

```
=== SONG ===
Title (English):
Title (Thai):
Composer / lyricist / year (if known):
Traditional or public domain? (yes / no / unknown):
Derived from:
Confidence:
Key: (for example C major; if the song uses a pentatonic or other scale, say which)
Time signature:
Tempo: (quarter notes per minute, as children normally sing it)

ABC:
X:1
T:<title>
M:<time signature>
L:1/8
Q:1/4=<tempo>
K:<key>
<melody lines: pickup notes (anacrusis) included, rests written as z,
 every accidental written explicitly, bar lines included>

NOTE NAMES (cross-check):
<notes separated by spaces, scientific pitch with middle C = C4, for example
 G4 C5:0.5 D5:0.5 E5:2 R:1
 where the number after the colon is the length in beats (a quarter note = 1 beat,
 an eighth = 0.5, a half note = 2); no colon means 1 beat; R:1 is a rest of 1 beat>

NUMBERS (cross-check): <movable-do numbers or Thai note letters, e.g. 5 1 2 3 or ซ ด ร ม>

Remarks: <anything uncertain, e.g. "bar 5, 3rd note is unsure">
```

If a song is `UNKNOWN`, just write the two lines `Title (English): ...` and
`UNKNOWN - <short reason>`.

## What I already know (verify it, do not trust it)

For **เพลงช้าง** two web sources agree on this core phrase (as numbers, 1 = do):
`5 3 2 3 5 1` then `5 3 2 3 1 2`. They disagree about how many repeated `5` notes come
at the very beginning (4 or 6), and neither gives the rhythm. Please settle this from a
reliable source if you can, or say that you cannot.

## Practical

- Plain text, so that I can paste your answer straight back. No pictures, no commentary
  outside the fields above.
- If you can produce a file, a **MIDI file of the melody only** is the most useful extra
  (it removes every possible transcription error). MusicXML is also welcome.
- If you can browse the web, please prefer sheet music from Thai music-education sites,
  school songbooks or MIDI collections, and give the URLs.
