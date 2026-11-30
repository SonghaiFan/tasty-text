# Apollo 11: a real Tasty Text reading example

The bilingual source is in `src/shared/apollo-case.ts`. It combines `Audio`, `Image`, `Video`, `Term` and an evidence-backed `Value` in one historical account. Homepage plain/enriched views are projections of the same compiled source. Playground opens this case by default; fictional component specimens remain separately labeled.

## Sources and credits

- Mission facts and three-person crew: [NASA Apollo 11 Mission Overview](https://www.nasa.gov/history/apollo-11-mission-overview/).
- Photograph: NASA / Neil Armstrong, **AS11-40-5903**. The subject is Buzz Aldrin, not Neil Armstrong. [NASA metadata](https://images-api.nasa.gov/search?q=AS11-40-5903&media_type=image).
- Audio: NASA, “Apollo 11: That's One Small Step for (a) Man”, from [Historical Sounds](https://www.nasa.gov/historical-sounds/). The local MP3 is the unchanged official download (about 12.95 seconds). The bracketed `[a]` in captions follows NASA's transcription convention; no word has been inserted into the recording.
- Video/poster: NASA, **One Small Step**, linked from [Apollo 11 Videos](https://www.nasa.gov/specials/apollo50th/videos-download.html). This is an archive-versus-2009-restoration comparison, not a newly reconstructed event. Local video is the 00:32–00:52 excerpt (20 seconds), resized to 640 px wide and compressed, with its original audio. NASA's matching transcript provides the quotation in the caption.

Original asset URLs:

- https://images-assets.nasa.gov/image/as11-40-5903/as11-40-5903~small.jpg
- https://www.nasa.gov/wp-content/uploads/2015/01/590331main_ringtone_smallStep.mp3
- https://images-assets.nasa.gov/video/One%20Small%20Step/One%20Small%20Step~medium.mp4
- https://images-assets.nasa.gov/video/One%20Small%20Step/One%20Small%20Step~medium.jpg
- https://images-assets.nasa.gov/video/One%20Small%20Step/One%20Small%20Step.srt

Retrieved 2026-11-11. The photograph and poster are unchanged NASA-provided size variants. Video conversion: `ffmpeg -ss 32 -i original.mp4 -t 20 -vf scale=640:-2 -c:v libx264 -crf 26 -preset fast -c:a aac -b:a 64k -movflags +faststart first-step.mp4`.

## Reuse

These archive assets are credited to NASA and are not relicensed under the library's software license. NASA's [Images and Media Guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) permit educational/informational use of NASA content generally not subject to US copyright; third-party and endorsement restrictions still apply. This historical demonstration does not imply NASA endorsement of Tasty Text. No NASA logo is used as product branding.

The demo intentionally does not fabricate a trend line or force every component into a historical account. Each enrichment provides a relevant recording, image, definition or sourced fact.
