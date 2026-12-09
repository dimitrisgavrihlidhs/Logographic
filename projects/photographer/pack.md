# The Photographer — how the shot actually happens · production pack

| | |
|---|---|
| Length · blocks | 30s · 3 |
| Aspect | 9:16 |
| Edit | full |
| Narrator | Ryan (en_US-ryan-high) |
| Approved | 2026-12-09 |

## Angle
Everyone thinks iconic wildlife and nature photos are lucky accidents — but behind every impossible shot is weeks of preparation, dangerous terrain, extreme conditions, and one precise moment that took everything to reach.

## Script (85 words)
MYTH    We look at a perfect wildlife photo and think: right place, right time. Lucky shot.
TWIST   There is no luck. Just obsession.
MECH A  To get that frame, photographers carry forty kilos of gear into altitude, cold, and silence — and wait. For days.
MECH B  They pre-focus on a blade of grass, lie still for hours, and release the shutter in a single breath.
KICKER  The photo takes a fraction of a second. The patience behind it takes a lifetime.

## Sources
- National Geographic, Behind the Shot series: https://www.nationalgeographic.com/photography
- Tim Laman, "How I Got the Shot" interviews — weeks in Borneo rainforest canopy
- Paul Nicklen, polar wildlife photography — days in −40°C conditions
- Vincent Munier, wildlife stalking methodology — silence, stillness, pre-focus technique

## Asset roster
| id | type | ar | content |
|---|---|---|---|
| style-key | key | 9:16 | lone photographer silhouetted on a mountain ridge at golden hour |
| env-ridge | environment | 9:16 | rocky mountain ridge, golden hour sky, mist in the valleys below |
| env-forest | environment | 9:16 | dense forest floor, shafts of morning light, dew on moss and ferns |
| env-plain | environment | 9:16 | open savannah plain, tall golden grass, distant treeline, dawn light |
| char-photographer | character | 2:3 | wildlife photographer, olive field jacket, worn boots, large telephoto lens |
| prop-camera | prop | 1:1 | professional camera body with 500mm telephoto lens on carbon tripod |
| prop-pack | prop | 1:1 | heavy expedition backpack, open, with lenses, rain cover, field notebook |
| prop-photo | prop | 1:1 | a single perfect photograph — a snow leopard mid-leap, pin-sharp |

## STYLE FORMULA (byte-identical everywhere)
STYLE: premium 3D animated short film still, glossy stylized-realistic CGI —
smooth appealing character proportions with realistic PBR materials (weathered
canvas fabric, worn leather, brushed aluminum, cold condensation, dry grass),
warm golden backlight, soft blue shadow fill, crisp specular highlights on
glass optics, shallow cinematic depth of field, physically plausible lighting,
subtle film grain. NOT photoreal, NOT flat 2D, no outlines, no text, no watermark, no UI.

## Style key prompt (9:16, no reference)
{FORMULA}
Vertical 9:16 still. A lone wildlife photographer silhouetted against a vast golden-hour sky stands on a rocky mountain ridge; they carry an enormous telephoto lens on a tripod over one shoulder and a heavy expedition backpack; mist fills the valleys below, the ridge falls away steeply on both sides, warm amber rim light outlines their figure against deep blue-purple sky.

## Sheet prompts (all: reference = sheets/style-key.png, except prop-photo = no reference)
env-ridge (9:16): {FORMULA} ENVIRONMENT SHEET — EMPTY LOCATION PLATE, take only the render style and palette from the reference image, NOT its subject. Vertical 9:16. A rocky mountain ridge at golden hour: jagged boulders and sparse alpine scrub, warm amber light from low sun, deep blue-purple sky, mist pooling in the valleys far below, no people, no animals, no gear.
env-forest (9:16): {FORMULA} ENVIRONMENT SHEET — EMPTY LOCATION PLATE, take only the render style and palette from the reference image, NOT its subject. Vertical 9:16. A dense temperate forest floor at dawn: thick moss-covered roots, shafts of cold blue-white light filtering through tall canopy, dew drops on broad fern leaves, shallow mist drifting at ground level. ABSOLUTELY NO people, NO animals, NO gear.
env-plain (9:16): {FORMULA} ENVIRONMENT SHEET — EMPTY LOCATION PLATE, take only the render style and palette from the reference image, NOT its subject. Vertical 9:16. An open savannah plain at first light: tall golden grass catching low warm light, faint orange horizon, cool blue upper sky, distant dark treeline, no people, no animals, no vehicles.
char-photographer (2:3): {FORMULA} CHARACTER SHEET, full body, front-facing 3/4 view, arms relaxed, neutral warm-grey flat backdrop. A wildlife photographer: olive-green weathered field jacket with many pockets, khaki cargo trousers, worn leather boots, dusty wide-brim hat, large 500mm telephoto lens resting on forearm, battered camera body, calm focused expression, weather-beaten face, light stubble.
prop-camera (1:1): {FORMULA} PROP SHEET, isolated on a plain neutral warm-grey backdrop, no scene, no hands, no people. A professional DSLR camera body in matte black with a 500mm telephoto super-telephoto lens, mounted on a carbon-fibre ball-head tripod, lens hood extended, focus ring visible, side 3/4 view.
prop-pack (1:1): {FORMULA} PROP SHEET, isolated on a plain neutral warm-grey backdrop, no scene, no hands, no people. A large expedition backpack lying open on its side: internal frame, padded lens dividers visible inside, a rain cover rolled at the base, a battered field notebook and pen in the front pocket, worn shoulder straps, dusty canvas, side 3/4 view.
prop-photo (1:1, no reference): {FORMULA} PROP SHEET. A single perfect wildlife photograph printed large and lying flat: it shows a snow leopard caught mid-leap between two boulders, every whisker pin-sharp, motion blur in the paws, natural mountain-grey bokeh background. The photo has a thin white border. No frame, no hands, no text.

## Block prompts
Each = {FORMULA} + the shot list below + the fixed tail:
"Characters only emote and gesture, they do NOT talk, no lip-sync, no dialogue. Diegetic sound effects only (wind, shutter clicks, footsteps on rock), no music, no voices. Continuity: characters, costumes, objects and lighting EXACTLY as in the reference images; same warm golden backlight in every shot. NEGATIVE: photorealism, 2D flatness, cartoon outlines, on-screen text, words, letters, numbers, captions, watermark, UI, extra characters, style drift, static freeze at start."

### Block 1 (0–10) — Myth + Twist · refs: env-plain, char-photographer, prop-camera
Vertical 9:16 3D animated sequence, 10s, 9 HARD CUTS exactly as timed:
SHOT 1 [0.0–0.8] MACRO whip: motion-blurred camera shutter blades snap open and closed, catching a flash of golden light. HARD CUT.
SHOT 2 [0.8–2.0] WIDE plain: a perfect golden savannah at dawn, still and empty; then a single distant figure with a tripod and enormous telephoto lens stands motionless in the tall grass. HARD CUT.
SHOT 3 [2.0–3.0] CLOSE-UP camera: the photographer's eye pressed to the viewfinder, the lens slowly tracking something off-screen. HARD CUT.
SHOT 4 [3.0–4.2] POV through viewfinder: a circular frame shows blurred golden grass, empty; a neon-green glowing question mark pulses in the centre. HARD CUT.
SHOT 5 [4.2–5.2] WIDE: the photographer standing completely still, tall grass nearly to their waist, early morning mist at their knees, no movement. HARD CUT.
SHOT 6 [5.2–6.4] CLOSE-UP face: calm, unblinking, breath forming a faint cloud in the cold air; a neon-green glowing X mark draws over the word "LUCK" then crosses it out. HARD CUT.
SHOT 7 [6.4–7.4] MEDIUM LOW: heavy expedition boots planted wide on rocky soil, tripod legs locked down, nothing moving. HARD CUT.
SHOT 8 [7.4–8.6] EXTREME CLOSE-UP: a single fingertip hovering a millimetre above the shutter release button, held perfectly still. HARD CUT.
SHOT 9 [8.6–10.0] PULL-BACK WIDE: the camera rises high above the savannah to reveal the photographer is a tiny dot in an enormous empty landscape stretching to the horizon in every direction, dawn colours flooding the sky.

### Block 2 (10–20) — Mechanism A · refs: env-ridge, env-forest, char-photographer, prop-pack
Vertical 9:16 3D animated sequence, 10s, 9 HARD CUTS exactly as timed:
SHOT 1 [0.0–1.2] LOW WIDE ridge: the photographer climbs a steep rocky ridge in the wind, enormous pack on their back, tripod strapped across the pack, leaning forward against the weight. HARD CUT.
SHOT 2 [1.2–2.2] CLOSE-UP pack: a neon-green glowing weight counter reads "42 kg" over the pack. HARD CUT.
SHOT 3 [2.2–3.2] MEDIUM: the photographer sets down the pack at the ridge top, kneels and opens it, checking the lenses inside by touch without looking. HARD CUT.
SHOT 4 [3.2–4.4] WIDE ridge: sitting against a boulder, sleeping bag pulled up, gear beside them, no shelter, stars beginning to appear in the darkening sky; a neon-green glowing calendar marks off DAY 1, DAY 2, DAY 3. HARD CUT.
SHOT 5 [4.4–5.6] CLOSE-UP hands: cracked fingers, cold-stiffened, carefully cleaning the front element of the telephoto lens with a microfibre cloth in near-darkness. HARD CUT.
SHOT 6 [5.6–6.6] MEDIUM forest: the photographer lying flat on wet forest floor, elbows in the mud, lens pointed at a blade of grass six inches away, a red dashed line traces the precise focus point. HARD CUT.
SHOT 7 [6.6–7.6] CLOSE-UP viewfinder: the blade of grass in sharp focus, everything else a soft blur; the focus ring turns a fraction of a millimetre, locking in. HARD CUT.
SHOT 8 [7.6–8.8] WIDE forest floor: the photographer completely still, lying in the mud, dew forming on their jacket, light changing imperceptibly as the sun rises. HARD CUT.
SHOT 9 [8.8–10.0] MACRO: a single dewdrop on the lens hood, perfectly round, reflecting the blurred forest in miniature.

### Block 3 (20–30) — Mechanism B + Kicker · refs: env-forest, char-photographer, prop-camera, prop-photo
Vertical 9:16 3D animated sequence, 10s, 9 HARD CUTS exactly as timed:
SHOT 1 [0.0–1.0] WIDE forest floor: everything still; the photographer's eye at the viewfinder, breath completely held, one finger on the shutter. HARD CUT.
SHOT 2 [1.0–2.0] CLOSE-UP viewfinder POV: blurred grass; then in one frame a snow leopard materialises mid-leap between two boulders, every whisker sharp; a neon-green glowing outline traces the animal. HARD CUT.
SHOT 3 [2.0–2.4] EXTREME CLOSE-UP: the shutter finger depresses — CLICK — a freeze-frame flash of white. HARD CUT.
SHOT 4 [2.4–3.4] CLOSE-UP camera back screen: the perfect photograph glows on the LCD, the snow leopard frozen mid-leap; the photographer's thumb hovers over the screen. HARD CUT.
SHOT 5 [3.4–4.6] MEDIUM: the photographer slowly sits up in the mud, holds the camera to their chest, eyes closed, one long exhale. HARD CUT.
SHOT 6 [4.6–5.8] CLOSE-UP prop-photo: the finished printed photograph lying flat, pin-sharp, the snow leopard mid-leap; the camera slowly pushes in. HARD CUT.
SHOT 7 [5.8–7.0] SPLIT SCREEN: left side — the photo (1/4000th of a second stamp in neon-green); right side — a neon-green timeline bar fills from zero across days and weeks. HARD CUT.
SHOT 8 [7.0–8.4] WIDE ridge: the photographer silhouetted again on the ridge at golden hour, small against the vast sky, pack on their back, walking back down alone. HARD CUT.
SHOT 9 [8.4–10.0] CLOSE-UP hold: the printed photograph lying on a wooden table, light raking across it, the leopard perfectly still forever; slow push-in. END.

## Edit map
punches: 2.0 (green X on LUCK), 11.4 (42kg counter), 14.4 (focus red dash), 22.0 (green outline on leopard), 25.4 (split screen timeline)
shakes: 3.0 (shutter click macro), 22.4 (shutter click freeze frame), 29.0 (final push-in)
