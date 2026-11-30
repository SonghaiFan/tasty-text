# Original demonstration media

These files were generated for Visually Enriched Text on 2026-11-11. They contain no third-party imagery, music, voices, or personal information. They are distributed under this repository's MIT license.

- `study.png`: original three-bar geometric illustration, 640 × 400. Decorative synthetic shapes, not measured data.
- `motion.mp4`: original four-second geometric fade animation, H.264, 640 × 400, 24 fps, no audio.
- `motion-poster.png`: a still frame from that animation.
- `tone.wav`: original two-second 440 Hz sine tone, mono PCM at 22,050 Hz, reduced amplitude and faded ends. No speech.

Generated locally with FFmpeg's `color`, `drawbox`, `fade`, `sine`, `afade`, and `volume` filters. The examples import assets through Vite so URLs work both at the site root and under GitHub Pages base paths. Media loads only when the reader opens its preview; playback requires user action.

- `chime.mp3`: original four-second synthesized chime, ascending C5/E5/G5 followed by descending G5/E5/C5, with fade envelopes and no speech. Generated locally with Python `wave` and encoded to MP3 using ffmpeg. Like the other original demonstration assets, released with this project's license.
