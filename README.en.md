<div align="center">

# Word Arena · 背单词擂台

**A two-player vocabulary battle game for the classroom, styled after Chinese xianxia fighting anime**

Answer right to strike. Three in a row unleashes a special. Six in a row fires an ultimate.

[![Play online](https://img.shields.io/badge/Play%20online-GitHub%20Pages-c9a35a?style=for-the-badge)](https://cdlixuefeng.github.io/word-arena/)
&nbsp;
![Single file](https://img.shields.io/badge/single%20file-works%20offline-2b2b2b?style=for-the-badge)
&nbsp;
![Zero dependencies](https://img.shields.io/badge/zero%20deps-pure%20HTML5-e34f26?style=for-the-badge)

[简体中文](README.md) | **English**

<img src="docs/ult.gif" width="760" alt="Ultimate demo: Xuan Ting, Nine Heavens Thunder">

</div>

---

## Contents

- [What it is](#what-it-is)
- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [How to play](#how-to-play)
- [Question types](#question-types)
- [The roster](#the-roster)
- [Quick start](#quick-start)
- [In the classroom](#in-the-classroom)
- [How it's built](#how-its-built)
- [Roadmap](#roadmap)
- [Credits](#credits)

## What it is

**Word Arena** is a head-to-head game for a classroom touchscreen. Two students stand on either side of the board, each answering their own English vocabulary questions. A correct answer makes your fighter attack. A wrong answer or a timeout resets your combo. Empty the other side's health bar to win.

Drilling vocabulary is dull. Here, every question lands like a hit in a fighting game, streaks get louder and flashier, and the whole class ends up watching to see who reaches their ultimate first.

## Highlights

- **10 fighters in a Chinese 3D anime style**, across seven elements (wind, fire, thunder, ice, earth, dark, light), men and women. Each has nine poses: idle, two normal attacks, special, ultimate, hit, block, victory and defeat.
- **Three-tier combo**: normal attack, then a special on 3 correct in a row, then an ultimate on 6. Ultimates dim the screen, cut in a close-up of the fighter, slow time and shake the stage before the final blow.
- **Seven element effect sets**, drawn live on Canvas: a storm of swords, a phoenix of fire, a thunder strike, a falling ice moon, erupting rock spires, a blood moon void, and a golden wheel of light.
- **No copying across the aisle**: each side gets different questions, each card sits under its own fighter, and one side's answer never appears in the other side's question.
- **Real vocabulary practice, not picture matching**: part of speech, English to Chinese, Chinese to English, sentence-translation true/false, and fill in the blank.
- **Fighter select** before each match, by keyboard, mouse or touch.
- **Victory screen** with the winner's name in brush script, light rays and particles, plus correct answers, best streak and accuracy.
- **One file, works offline**: a single `index.html` holds every image, font, pronunciation clip and line of code. Copy it to a USB stick and it runs with no network.

## Screenshots

| Fighter select | In battle |
| :---: | :---: |
| <img src="docs/select.jpg" alt="Fighter select"> | <img src="docs/battle.jpg" alt="In battle"> |

**Ultimates and specials across the seven elements**

<img src="docs/ults.jpg" alt="Seven element ultimates">

| Victory screen | The roster |
| :---: | :---: |
| <img src="docs/victory.jpg" alt="Victory screen"> | <img src="docs/roster.jpg" alt="Ten fighter portraits"> |

## How to play

1. Each side picks a fighter, then press **开战** (Fight) or `Enter`.
2. Both sides get a question at the same time and answer independently, **15 seconds** per question.
3. Right answers attack; a wrong answer or timeout resets your streak. The first to drain the other's **1500** HP wins.

### Combo rules

| Streak | Move | What happens |
| :---: | :--- | :--- |
| 1, 2 | Normal attack | Two alternating strikes with slash trails, sparks and hit flash |
| 3 | Special | The fighter's element special, more damage |
| 6 | Ultimate | Screen dim, close-up cut-in, slow-motion finish, the most damage |
| Wrong / timeout | — | Streak resets to zero |

After an ultimate, the count starts over so you can build toward the next one.

### Controls

| | Left player | Right player |
| :--- | :---: | :---: |
| Answer (options 1–4) | `A` `S` `D` `F` | `J` `K` `L` `;` |
| Switch fighter on select | `A` / `D` | `J` / `L` |
| Start the match | `Enter` | `Enter` |
| Touch / mouse | Tap an option on your side | Tap an option on your side |

The top bar has **自动演示** (auto demo) and **重开** (restart). Auto demo rotates fighters and loops matches on its own, handy as a warm-up before class.

## Question types

| Type | Example | Choices |
| :--- | :--- | :---: |
| Part of speech | What part of speech is `museum`? | 1 of 4 |
| English → Chinese | `borrow` → pick the Chinese meaning | 1 of 4 |
| Chinese → English | 图书馆 → pick the English word | 1 of 4 |
| Sentence translation | *She often goes to the library on weekends.* / 她周末经常去博物馆。 Is the translation right? | True / False |
| Fill in the blank | A sentence with a gap; four options of the same part of speech, only one fits | 1 of 4 |

The built-in bank targets upper primary to first-year middle school in China: **64 words, 30 sentence pairs and 28 fill-in-the-blank items**, every word with spoken pronunciation.

## The roster

| Fighter | Element | Weapon | Normal | Special | Ultimate |
| :--- | :---: | :--- | :--- | :--- | :--- |
| 萧寒 Xiao Han | Wind | Sword | 疾风斩 Gale Slash | 流风剑气 Flowing Wind Blades | 青锋·万剑归宗 Ten Thousand Swords |
| 绯羽 Fei Yu | Fire | Feather fan | 扇影 Fan Shadow | 焚羽 Burning Feathers | 朱雀·焚天 Vermilion Bird Skyfire |
| 玄霆 Xuan Ting | Thunder | Spear | 破阵枪 Line Breaker | 雷枪掷 Thunder Javelin | 九霄·天雷殛 Nine Heavens Thunder |
| 霜月 Shuang Yue | Ice | Jade flute | 寒袖 Frost Sleeve | 冰棱阵 Icicle Array | 霜华·月落 Frost Moonfall |
| 岳峙 Yue Zhi | Earth | Great axe | 裂石斩 Stone Splitter | 岩柱崩 Rock Pillars | 开山·镇岳 Mountain Cleaver |
| 沙棠 Sha Tang | Earth | Chain whip | 缠沙鞭 Sand Lash | 流沙岩刺 Quicksand Spikes | 黄沙·万里 Endless Dunes |
| 冥夜 Ming Ye | Dark | Black blade | 影斩 Shadow Cut | 冥刃 Netherblade | 永夜·噬魂 Eternal Night |
| 幽兰 You Lan | Dark | Paper umbrella | 伞刃 Umbrella Edge | 幽影千刃 Thousand Shadows | 幽冥·伞葬 Umbrella Requiem |
| 曜辰 Yao Chen | Light | Golden bow | 曜光矢 Radiant Arrow | 三星连珠 Three Star Volley | 落日·贯虹 Sunset Rainbow |
| 昭华 Zhao Hua | Light | Bell staff | 金铃印 Golden Bell Seal | 圣光阵 Holy Light Array | 昭明·天光 Heavenly Radiance |

## Quick start

**Play online**: <https://cdlixuefeng.github.io/word-arena/>. Chrome or Edge in full screen (`F11`) looks best.

**Play offline**:

```bash
git clone https://github.com/cdlixuefeng/word-arena.git
# Open word-arena/index.html directly. No server, no network.
```

Or download just `index.html` and carry it to class on a USB stick.

## In the classroom

- **Hardware**: designed at 1920×1080 and scales to fit. Works on an interactive whiteboard, or a projector with two keyboards.
- **Format**: two students per match while the class guesses quietly. Best of three, or king of the hill where the winner stays on.
- **Pacing**: a match runs about 3 to 5 minutes, good for a warm-up or an end-of-lesson review.
- **Readable from the back row**: large bold question text, health bars and streaks across the top.

## How it's built

- **Vanilla stack**: HTML5 Canvas 2D and plain JavaScript, no frameworks or dependencies.
- **Layered rendering**: background, fighters and foreground effects draw on separate layers. Particles, slash trails, light pillars, sigils and afterimages are procedural, not sprite sheets.
- **Game feel**: timing borrowed from fighting games, with hit-stop, screen shake, hit flash, knockback, slow motion and damage numbers.
- **Character art**: AI-generated 3D anime portraits. Each fighter starts from a master design, and every pose is drawn from that reference so the character stays consistent. Every cut-out was checked by hand.
- **Sound effects**: synthesized live with the Web Audio API (sword wind, impacts, thunder, rock, shadow, bells, gong), so there are no audio files to load.
- **Pronunciation**: pre-generated with edge-tts and embedded.
- **Packaging**: a build script inlines images, subsetted Chinese fonts and audio into one `index.html` of about 13.6 MB.

```
word-arena/
├── index.html      # the game (single file, all assets inlined)
├── README.md       # Chinese README
├── README.en.md    # English README
└── docs/           # screenshots and GIF for the READMEs
```

## Roadmap

- [x] 10 fighters, seven element effect sets, fighter select
- [x] Five vocabulary question types, different questions per side
- [x] Victory animation and match stats
- [ ] Background music and richer impact sounds
- [ ] Word banks by textbook and grade (PEP, FLTRP, RAZ and more)
- [ ] Custom word list import for teachers
- [ ] Unique effects for every fighter
- [ ] More subjects (classical poems, mental math and more)

## Credits

- Fonts: 龚帆霸道体 (ink edition), 优设标题黑 (YouSheBiaoTiHei), Alibaba PuHuiTi
- Pronunciation: edge-tts
- Character and stage art: AI-generated

---

<div align="center">

If this helps your classroom, a ⭐ Star is appreciated.

</div>
