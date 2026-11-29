# OpenClaw memory series

The words used in the two-part blog series on how OpenClaw's memory and night job work. Part 1 covers the memory and its search; Part 2 covers the night job. Where OpenClaw uses a different word, it is shown in the definition.

## Language

### Memory and search

**Fact**:
One thing the agent was told or learned, written as one bullet or one short line in a note.
_Avoid_: claim, memory item

**Chunk**:
A slice of a note cut by size so it can be searched. One chunk can hold several facts.
_Avoid_: snippet, passage

**Retrieval search**:
The search the agent runs over its notes (`memory_search`). It returns the chunks that match a question, and it is the only thing that adds search marks.
_Avoid_: lookup (that word is for finding a card by its fingerprint)

**Night job**:
The scheduled review that decides what moves from short-term memory into long-term memory. OpenClaw calls it dreaming.
_Avoid_: dreaming (outside the "what OpenClaw calls it" box), consolidation

**Phase**:
One of the night job's three steps, run in a fixed order: Light, REM, Deep.
_Avoid_: stage

### Cards and counts

**Card**:
A small record the night review keeps about one piece of text: its name, a short snippet, and tallies of how it has been used.
_Avoid_: entry, row, recall entry

**Chunk card**:
A card named after lines in a file. The first search that returns the chunk creates it.
_Avoid_: path entry

**Fact card**:
A card named after the fingerprint of one fact's text. Light creates it.
_Avoid_: claim entry

**Scorecard**:
The table that holds every card.
_Avoid_: recall store

**Mark**:
One count on a card that counts toward Deep's three rules. A search mark means a search returned the card; a note mark means Light found its text in a daily note or a chat transcript.
_Avoid_: tally, hit, recall

**Tick**:
One bonus count that Light or REM gives a card. It adds a little to the score and never counts toward the three rules.
_Avoid_: signal, boost, hit

**Fingerprint**:
A short code made from a text. The same text always gives the same code, and any other text gives a different one. It can say whether two texts are identical, never whether one sits inside another.
_Avoid_: hash (after its first mention)

### The night review

**Theme**:
A topic REM sees across several cards. It goes to the dream diary and nowhere else.
_Avoid_: bucket, category

**Dream diary**:
The readable record of each night's review, written for people. It is never a source for promotion.
_Avoid_: dream log

**Three rules**:
The tests a card must pass in Deep to be kept: enough marks, enough different questions, and a high enough score.
_Avoid_: threshold, gate

**Promotion**:
A card's text being added to long-term memory because it passed the three rules. The verb is promote.
_Avoid_: saved, save, kept
