---
# Copy this file to <town-slug>.md — the filename becomes the URL.
# Files starting with _ are ignored by the loader, so this one never builds.
# Set draft: false when it's ready to publish.

town: Town Name
state: Queensland
region: Local region, e.g. Wide Bay # optional, shown as the eyebrow
tagline: The one-line hook, under about 60 characters

# Meta description and card blurb. 140-160 characters is the sweet spot —
# long enough to say something, short enough that Google shows all of it.
summary: >-
  One or two sentences that would make someone typing "what's in <town>" into Google
  click this instead of the council website.

video:
  id: TODO # the 11 characters after watch?v=
  title: 'Exactly as it appears on YouTube'
  published: 2026-01-01 # the real upload date
  # durationSeconds: 240 # optional, adds duration to the VideoObject markup

location:
  lat: -25.0000
  lng: 152.0000
  highway: Bruce Highway # optional — the road people miss it from
  turnoff: Two hours north of somewhere # optional, in plain words

# 3-5 hard numbers. These are the strip under the hero.
facts:
  - label: Settled
    value: '1849'
  - label: Population
    value: '1,900'

# Straight off the YouTube chapter list. Times are m:ss or h:mm:ss.
chapters:
  - time: '0:00'
    label: The town everyone drives past

# The practical half of the page, and the reason it earns search traffic.
# Be specific: what's there, whether it's open, what it costs, where to park.
stops:
  - name: The museum
    where: Street name # optional
    note: >-
      What it actually is and why you'd stop. One or two sentences.
    url: https://example.com # optional

sources:
  - label: Council heritage page
    url: https://example.com

credits: >-
  Map © OpenStreetMap contributors. Footage shot on location.

# Optional hero still. Put the file in public/towns/ and reference it from the root:
# hero:
#   src: /towns/town-slug.jpg
#   alt: Wide shot of the main street at dusk

draft: true
---

Open with the thing that makes someone stop scrolling. One or two short paragraphs, then
get into it.

## Why the town is where it is

A river crossing, a gold road, good dirt. This is the section that answers the question
nobody else on the internet has bothered to answer about this town.

## What happened next

The boom, or the bust, or the bypass.

## Worth the turn?

Close it out. The stops list renders below this, so don't repeat it here — this is for the
verdict.
