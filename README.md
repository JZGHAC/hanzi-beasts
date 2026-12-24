# 字兽 Hanzi Beasts

PSLE Chinese revision game. Upload every file and folder here to your GitHub Pages repository (keep the `strokes` folder).

- `index.html` — 字兽 Hanzi Beasts (stage 1: catch, care, evolve, battle; stage 2: 墨贼 The Ink Thief story with comprehension, 完成对话 and 书面互动; stage 3: the Academy with 作文, 口试 and 听力; background music)
- `classic.html` — the earlier practice game, kept for reference (everything is now inside 字兽)
- Saved progress stays in each browser; use More › Save code to move it between devices.

Credits: characters from the MOE 2015 Chinese syllabus list; meanings from CC-CEDICT (CC BY-SA 4.0); stroke data from Hanzi Writer / Make Me a Hanzi (Arphic Public License, see strokes/LICENSE-ARPHIC.txt).

Note: recording and speech checking in the Echo Cave need microphone permission (works on GitHub Pages over https; not inside the Claude artifact preview).

## Stage 4: Beast Shop (hb-shop.js)
- Shop button on Camp (or tap the coin counter). Four shelves: Hats (12), Paint pots (6), Camp decorations (7), Items (4).
- Hats and paint show on the beast everywhere it appears (team, camp, battles, story). Dress up from any beast's page.
- Up to 4 decorations in camp. A daily deal gives 40% off one item. Some items unlock at higher trainer levels.
- Items: streak shield (max 3), hint scroll (faint outline once while waking; the beast wakes but doesn't move up a memory box), lucky charm (10 searches at 3x shiny chance), battle potion (+50 health).
- Hint scrolls never count as remembering from memory, so they can't be used to evolve beasts.

## QC pass (Dec 2026)
- Character meanings rewritten for learners (750 hand-checked glosses; the rest from CC-CEDICT with the matching reading). Removed "Taiwan pr.", "100 ml", "undefined" etc.
- Word meanings: filled the 293 empty ones and hand-fixed ~900 common words (e.g. 木头 = wood; log, not "blockhead").
- Story passages re-segmented (jieba) with context pinyin, so tap-to-translate no longer splits 老婆婆 into 老婆 + 婆 or 手机 into 手 + 机关.
- PSLE listening drill is now always exactly 10 questions.
- Economy: +2 coins per beast woken from memory (+1 with help); story replays give 5 coins unless stars improve; writing tasks need 15+ characters to earn coins.
- Layout: gym card on phones, sleepy banner overflow, battle arena height on phones, bigger play buttons on phones, shop deal never picks a locked item.

## Learning fixes (bank-more.js)
- Sleepy beasts show "?" instead of their character, so waking one is a real memory test.
- Battle questions: 83 new Primary 6 questions; each battle mixes easy/main/hard by recent accuracy, puts unseen questions first and brings missed ones back.
- P1 and P2 battles use word-meaning, pinyin and character questions generated from that level's own word list. P1 has its own five Act 1 chapters.
- 短文填空: 23 blotted pages (20 + 3 for P1). One per story act before the boss, and in the daily plan every third day.

## Beast art v2 (hb-beasts.js, loaded after hb-art.js)
- Picture beasts: characters that name a thing are drawn as that thing (PIC map at the end of the object list). Add a character with map('kind','字').
- Element species: four per element (FAMILY) for all other characters, chosen by a fixed hash so a beast never changes species.
- Each beast has three body plans. Belly colour and the master's aura show its element.

## Battles, layout and places
- Battle turn: choose a move (Quick / Strong / Guard / Ultimate) or swap beast, then answer. Quick draws easier questions, Strong harder ones. Ultimate needs a Master beast and 3 correct answers. Every third turn an enemy charges a big attack; Guard blocks it.
- Five tabs. Settings and the parent screen are behind the gear on Camp. The Academy shows one suggested activity plus three halls.
- hb-places.js: one scene per story act. From 760px wide the type and buttons are larger; from 1000px screens use two columns.

## Quick start, daily rival, Speed Arena (hb-arena.js)
- New players pick a beast and level, catch it, then go straight into a two-move first battle they cannot lose. The name is asked afterwards.
- Rival 阿宝 Bao is a daily task. His team matches the player's team size and best form. First win each day: 20 coins, later wins 5.
- Waits after correct answers can be skipped with a tap or the space bar (battles, swarm catch, waking beasts).
- Speed Arena: 60 seconds, multiplier up to x5, best scores per level, separate grown-up score that does not touch the child's statistics. Coins for the first 3 runs each day.

## Sound, effects and region art
- hb-music.js: each tune has 3-4 sections in a 53-71 second form with small random ornaments. Music drops to 10% while Chinese is spoken.
- hb-fx.js: particles, projectiles, damage numbers, hit-stop, flying coins, element attack sounds. Honours "reduce motion"; the game works without this file.
- hb-places.js now also draws the six Explore regions, which appear behind beasts when catching and battling.

## People (hb-people.js)
Portraits for the six gym leaders, rival Bao, Professor Hua and Mei Mei. personSVG(key) draws one; GYM_SAY in hb-game.js holds each leader's line.

## Home Screen app
- `manifest.webmanifest` + `icons/`: name, icon and full screen.
- `sw.js`: keeps a full copy of the game on the device so it works offline. **It is generated.** It holds a version number made from all the files, so always upload it together with the other files; if a file is changed by hand and `sw.js` is not, devices keep the old copy.
- `hb-app.js`: install steps, "new version" card, backup file, weekly backup reminder.
- `vendor/`: HanziWriter and the Baloo 2 font, with their licences.

### Upload to GitHub Pages
Upload everything in this zip, including the `icons`, `strokes` and `vendor` folders. Keep `sw.js` next to `index.html`.

## Pinyin, voice and question mix
- `vendor/pinyin-*.woff2`: tone-mark letters drawn for this game (derived from Baloo 2, SIL OFL), so i loses its dot under a tone mark.
- Tone marks for 一 and 不 are written as they are spoken (yí yàng, yì qǐ, bú yào), to match the voice.
- One ranked Mandarin voice is used everywhere (`speakParts` in `hb-game.js`); `HB_SAY` lists characters that are read inside a word.
- `bank-new.js`: 2,175 Chinese-only questions. `TW` in `hb-game.js` sets how often each kind appears.
