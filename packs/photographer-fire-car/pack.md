# The Fire-Car Shot — a photographer gets too close · production pack

| | |
|---|---|
| Length · blocks | 30s · 3 |
| Aspect | 9:16 |
| Edit | full |
| Narrator | Christopher (en-US-ChristopherNeural) |
| Approved | 2026-12-09 |

## Angle
A photographer finds a car burning alone on an empty road at dusk and keeps creeping closer for "the perfect shot", eyes glued to the viewfinder. A tyre bursts, he dives clear, the camera flies and fires in mid-air — and the best frame of his life is a blurry photo of his own shoes. The long zoom lens sat unused in his bag the whole time. Comedy beat, nobody hurt; the payoff doubles as a safety tip (shoot fire from a distance, use the zoom).

## Script (80 words)
HOOK    Every photographer chases one perfect shot. His was a car on fire, alone on an empty road.
TWIST   Twenty metres felt too far. Ten felt too far. So he kept walking in.
BUILD A Paint blistered, tyres hissed, smoke rolled overhead — and he never once looked up from the viewfinder.
BUILD B Then a tyre burst. He dove, the camera flew, and the shutter fired in mid-air.
KICKER  The best photo of his life? A blurry shot of his own shoes. Next time, use the zoom.

## Sources
Fiction — no factual claims beyond the safety tip. Tone rule: slapstick, not injury. The photographer is never touched by flame, ends unhurt and embarrassed.

## Asset roster
| id | type | ar | content |
|---|---|---|---|
| style-key | key | 9:16 | burning car on an empty road at dusk, tiny photographer silhouette |
| env-road | environment | 9:16 | empty two-lane country road, dry grass verges, distant hills, dusk sky |
| env-roadside | environment | 9:16 | gravel shoulder and ditch, guardrail, low camera height, same dusk |
| char-photographer | character | 2:3 | photographer, mustard beanie, olive field jacket, camera strap, sling bag |
| prop-car-burning | prop | 1:1 | boxy red 1990s hatchback, engine bay ablaze, flames through windows |
| prop-car-scorched | state | 1:1 | same car, fire dying, blistered paint, one tyre burst flat |
| prop-camera | prop | 1:1 | black mirrorless camera with short kit lens, worn strap |
| prop-zoom-lens | prop | 1:1 | long white telephoto zoom lens, tucked in the open sling bag |

## STYLE FORMULA (byte-identical everywhere)
STYLE: premium 3D animated short film still, glossy stylized-realistic CGI —
smooth appealing character proportions with realistic PBR materials (glossy
car paint, blistering lacquer, rubber, worn canvas, cracked asphalt, dry grass),
deep dusk light with a violet-to-amber sky, warm orange firelight as key light,
volumetric smoke and floating embers, soft ambient occlusion, crisp specular
highlights, shallow cinematic depth of field, physically plausible lighting,
subtle film response. NOT photoreal, NOT flat 2D, no outlines, no text, no
watermark, no UI, no gore, no injury.

## Style key prompt (9:16, no reference)
{FORMULA}
Vertical 9:16 still. A boxy red 1990s hatchback burns alone in the middle of an empty two-lane country road at dusk, flames pouring from the engine bay and side windows, a tall column of dark smoke rising into a violet-to-amber sky; far away on the road a tiny photographer in a mustard beanie raises a camera. Low angle, firelight from the car, embers drifting, long glossy reflections on the asphalt.

## Sheet prompts (all: reference = sheets/style-key.png, except states = base sheet)
env-road (9:16): {FORMULA} ENVIRONMENT SHEET — EMPTY LOCATION PLATE, take only the render style and palette from the reference image, NOT its subject. Vertical 9:16. An empty two-lane country road running straight to the horizon, faded white centre line, dry golden grass verges, rolling hills, a single leaning telephone pole, violet-to-amber dusk sky. ABSOLUTELY NO car, NO fire, NO people, NO animals.
env-roadside (9:16): {FORMULA} ENVIRONMENT SHEET — EMPTY LOCATION PLATE, take only the render style and palette from the reference image, NOT its subject. Vertical 9:16. Low camera height on a gravel road shoulder: loose gravel, a shallow grassy ditch, a dented steel guardrail, the asphalt edge in the foreground, dusk sky. ABSOLUTELY NO car, NO fire, NO people, NO animals.
char-photographer (2:3): {FORMULA} CHARACTER SHEET, full body, front-facing 3/4 view, arms relaxed, neutral sand-colored flat backdrop. A photographer in his thirties: mustard knit beanie, olive canvas field jacket with many pockets, grey hoodie underneath, dark jeans, scuffed brown boots, a black mirrorless camera on a worn strap around his neck, a canvas sling bag on one hip. Stylized-realistic adult face, light-brown skin, short dark beard, eager, slightly obsessive expression.
prop-car-burning (1:1): {FORMULA} PROP SHEET, isolated on a plain neutral sand-colored backdrop, no scene, no hands, no people. A boxy red 1990s three-door hatchback, side 3/4 view, bright flames pouring from the engine bay and the side windows, dark smoke rising, paint starting to bubble at the hood, no license plate text.
prop-car-scorched (1:1, ref = prop-car-burning): {FORMULA} PROP SHEET, isolated on a plain neutral sand-colored backdrop, no scene, no hands, no people. The same red hatchback exactly as in the reference image, now with the fire dying to low flickers, paint blistered black and grey across the hood, front tyre burst and flat with shredded rubber, thin smoke curling up.
prop-camera (1:1): {FORMULA} PROP SHEET, isolated on a plain neutral sand-colored backdrop, no scene, no hands, no people. A black mirrorless camera with a short kit lens, worn leather-look strap, scuffed corners, side 3/4 view.
prop-zoom-lens (1:1): {FORMULA} PROP SHEET, isolated on a plain neutral sand-colored backdrop, no scene, no hands, no people. A long white telephoto zoom lens with a black hood, half tucked in an open olive canvas sling bag, side 3/4 view.

## Block prompts
Each = {FORMULA} + the shot list below + the fixed tail:
"Characters only emote and gesture, they do NOT talk, no lip-sync, no dialogue. Diegetic sound effects only (fire crackle, wind, shutter clicks, tyre burst, gravel), no music, no voices. Continuity: character, costume, car, camera and lighting EXACTLY as in the reference images; same dusk sky and orange firelight in every shot. The photographer is never touched by flames and is never hurt. NEGATIVE: photorealism, 2D flatness, cartoon outlines, on-screen text, words, letters, numbers, captions, watermark, UI, extra characters, gore, injury, burns, explosion fireball, style drift, static freeze at start."

### Block 1 (0–10) — Hook + Twist · refs: env-road, char-photographer, prop-car-burning
Vertical 9:16 3D animated sequence, 10s, 9 HARD CUTS exactly as timed:
SHOT 1 [0.0–0.6] MACRO whip: motion-blurred orange flame tongues and embers whip sideways across frame. HARD CUT.
SHOT 2 [0.6–1.8] WIDE road: the red hatchback burns alone in the middle of the empty country road, smoke column rising into the dusk sky; far behind it the photographer stops on the road, tiny. HARD CUT.
SHOT 3 [1.8–2.8] MEDIUM: the photographer's face lit orange, eyes widening, a slow delighted grin; he lifts the camera. HARD CUT.
SHOT 4 [2.8–3.6] CLOSE-UP: his finger presses the shutter button, a tiny click. HARD CUT.
SHOT 5 [3.6–4.8] WIDE from behind him: he stands far from the car; a glowing neon-green ring traces a circle on the asphalt around his feet, then the ring jumps forward a few metres. HARD CUT.
SHOT 6 [4.8–6.0] LOW tracking on boots: scuffed brown boots step forward over the faded centre line, gravel crunching. HARD CUT.
SHOT 7 [6.0–7.0] MEDIUM: he checks the camera screen, frowns, shakes his head, steps closer. HARD CUT.
SHOT 8 [7.0–8.0] MACRO: one eye pressed to the viewfinder, the reflection of flames dancing in the pupil. HARD CUT.
SHOT 9 [8.0–10.0] HIGH WIDE crane: the empty road, the burning car, and the photographer now much closer, still walking in, his long shadow stretching back behind him.

### Block 2 (10–20) — Build A · refs: env-road, char-photographer, prop-car-burning
Vertical 9:16 3D animated sequence, 10s, 9 HARD CUTS exactly as timed:
SHOT 1 [0.0–1.2] CLOSE-UP hood: glossy red paint blisters and bubbles in the heat, lacquer splitting. HARD CUT.
SHOT 2 [1.2–2.2] CLOSE-UP front tyre: rubber sags and hisses, wisps of smoke curling from the sidewall; a neon-green glowing outline pulses around the tyre. HARD CUT.
SHOT 3 [2.2–3.2] WIDE: a thick roll of dark smoke passes over the photographer's head like a ceiling; he does not look up, crouching for a lower angle. HARD CUT.
SHOT 4 [3.2–4.2] MEDIUM side: he crab-walks sideways in a crouch, camera glued to his eye, firelight on his jacket. HARD CUT.
SHOT 5 [4.2–5.2] CLOSE-UP: his canvas sling bag swings open, the long white zoom lens peeks out unused. HARD CUT.
SHOT 6 [5.2–6.2] MACRO: the shutter button pressed again and again, rapid clicks. HARD CUT.
SHOT 7 [6.2–7.2] MEDIUM: sweat beads on his forehead under the beanie, he squints but keeps shooting. HARD CUT.
SHOT 8 [7.2–8.6] WIDE low angle from beside the tyre: the photographer is now only a few steps from the car, a red dashed line flashes between him and the swelling tyre. HARD CUT.
SHOT 9 [8.6–10.0] MACRO: the tyre's sidewall bulges outward, slow push-in, embers drifting past.

### Block 3 (20–30) — Build B + Kicker · refs: env-roadside, char-photographer, prop-car-scorched, prop-camera
Vertical 9:16 3D animated sequence, 10s, 9 HARD CUTS exactly as timed:
SHOT 1 [0.0–0.8] CLOSE-UP: the tyre bursts with a puff of smoke and shredded rubber, no fireball. HARD CUT.
SHOT 2 [0.8–2.0] MEDIUM slow motion: the photographer dives sideways toward the road shoulder, beanie flying, the camera slipping off his neck and spinning into the air. HARD CUT.
SHOT 3 [2.0–3.0] CLOSE-UP slow motion: the camera tumbles mid-air against the dusk sky, its shutter firing with a tiny flash. HARD CUT.
SHOT 4 [3.0–4.0] WIDE roadside: he lands safely in the grassy ditch behind the guardrail, unhurt, gravel scattering; the camera thumps down in the grass beside him. HARD CUT.
SHOT 5 [4.0–5.0] MEDIUM: he sits up, sooty-faced and blinking, beanie gone, and grabs the camera. HARD CUT.
SHOT 6 [5.0–6.2] CLOSE-UP over shoulder: he checks the camera screen; it shows a blurry tilted photo of his own scuffed brown boots. HARD CUT.
SHOT 7 [6.2–7.2] CLOSE-UP: his face falls, slow deadpan blink. HARD CUT.
SHOT 8 [7.2–8.4] CLOSE-UP: in the open sling bag beside him the long white zoom lens rests, glinting; a neon-green glowing outline traces the lens. HARD CUT.
SHOT 9 [8.4–10.0] HIGH WIDE hold: the scorched car smouldering quietly on the empty road far away, the photographer sitting small in the ditch, slow pull-back. END.

## Edit map (draft; punches move to word timestamps after voicing)
punches: 3.2 (shutter click), 5.0 (twist "kept walking in"), 14.6 (zoom lens peek), 20.0 (tyre burst), 26.0 (photo of shoes reveal), 28.0 (kicker "use the zoom")
shakes: 20.0 (tyre burst), 23.2 (lands in ditch)
overlays (post, not generated): "20 m" → "10 m" → "3 m" distance tags on the green ring 3.6–9.8; "ISO 6400 · 1/8000" readout on the viewfinder macro 7.0–8.0
sfx: shutter clicks on 3.2 / 15.4–16.0 (burst) / 22.4 (mid-air click); tyre burst 20.0; record-scratch or silence beat on 26.0

## Generated sheets (2026-12-09 · Seedream 5.5 · OpenArt › Personal Project › Fire-Car Shot)
All 8 sheets in `sheets/` (preview: `sheets/_contact.jpg`). Notes: style key leans slightly more photoreal than the formula; prop-car-scorched kept a dusk-sky backdrop instead of sand (fine as a reference).
