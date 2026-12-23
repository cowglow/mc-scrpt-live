---
name: qc-post
description: Quality-check a journal post in src/posts before it is published - frontmatter, spelling, grammar, unfinished sentences, names and event facts, links and formatting - without flattening the author's voice. Use whenever the user asks to QC, proofread, review, check, or polish a post or journal entry, or asks whether a post is ready to publish, even if they don't name the file.
argument-hint: "[YYYY-MM-DD | path]"
---

# QC a journal post

Posts are personal, first-person writing by MC SCRPT. The job is to catch what the author would be embarrassed to find after publishing, and leave everything else sounding like them.

## 1. Pick the post

Use the date or path given. Otherwise take the post in `src/posts/` with uncommitted changes, or the newest by file name if there is none. If several have changes, check each one.

Read the whole post, plus the two most recent other posts as a reference for voice and for how recurring names are spelled.

## 2. Check

**Frontmatter** (parsed by `src/lib/posts.ts`, one `key: value` per line, not full YAML)

- `title`, `date` and `summary` are present and not empty. A missing one doesn't fail the build; it just shows up blank or as the file name.
- `date` matches the file name. The file name is the URL; `date` controls display and sort order.
- `summary` reads well alone, because it is all the RSS feed shows besides the title and link.
- `oldSlug` belongs only on a post that was already live at another address. On a new post it creates a pointless redirect, so flag it. Check with `git log --follow -- <file>`.
- `draft: true` hides the post. Mention it if set, since the author may think the post is ready.

**Completeness**

- Sentences or paragraphs that stop midway, leftover notes, placeholders, an empty body.
- The sign-off. Recent posts end with "Until we meet again, keep on dancing" (no full stop). Mention it if missing; it's a habit, not a rule.

**Language**

- Spelling, grammar, punctuation, missing or doubled words. Look hard for real-word slips a spellchecker passes: "that" for "than", "one" for "once", "base" for "bass", "seen" for "scene".
- Sentences a reader would have to read twice, or whose meaning is ambiguous. Offer a rewording, but where you can't tell what was meant, ask instead of guessing.
- German words, umlauts and quoted names. Also German-influenced English that changes the meaning, e.g. "sympathetic" for _sympathisch_ (likeable).

**Facts**

- Compare events, dates, venues and line-ups with `src/data/previous-shows.json` and `src/data/upcoming-shows.json`. An event missing from the data is not proof of an error, so word it as a question.
- Compare artist, crew and venue names with the event data and earlier posts. If a name appears nowhere in the repo, list it for the author to confirm rather than "correcting" it.
- Relative time ("three days until", "last week") must hold on the post's date.
- Claims that contradict an earlier post.
- Private details about other people, such as real names, health or money, that they may not want public. Raise these once, as a question.

**Links and formatting**

- Links and images resolve. Images need alt text.
- `npx prettier --check <file>`.

## 3. Protect the voice

Leave these alone: slang and scene talk ("gotta", "kinda", "big up to dem", "homie"), "Vibe Lifting", sentences starting with "And" or "But", fragments used for rhythm, strong opinions, and stylised names such as dotbass, DubWorXx and [IVY]. Prefer the smallest edit that fixes the problem. If a sentence is correct but you would have written it differently, say nothing.

## 4. Report

Don't edit the post yet: the author decides what goes out under their name. Report in this shape, leaving out empty sections:

```
**<file>: Ready | Ready after fixes | Not ready**

**Must fix** - errors, unfinished text, broken links or frontmatter
1. "<original>" → "<replacement>" (reason, only if not obvious)

**Questions** - facts, names or meanings only the author can settle
2. ...

**Suggestions** - optional clarity edits
3. "<original>" → "<replacement>"
```

Number straight through so the author can answer "fix 1-6, skip 7". "Not ready" is for unfinished text or a question that could change what the post says; errors with an obvious fix are "Ready after fixes". If the post is clean, say so in one line and don't pad the report.

End by asking which items to apply.

## 5. Apply

Apply only what was approved, then run `npx prettier --write <file>` and show the diff. Don't commit or push unless asked: pushing to `main` publishes the site.
