# For My Bibib ♡

A personal, romantic website made for Claire. Plain HTML, CSS and JavaScript. No frameworks, no build step, and it works straight from GitHub Pages.

## Project structure

```
claire-website/
├── index.html              ← the page (all the text lives here)
├── css/style.css           ← colors, fonts, animations, layout
├── js/script.js            ← hearts, music player, buttons, surprise
├── assets/
│   ├── audio/              ← 🎵 PUT YOUR SONG HERE
│   └── images/             ← 📷 put photos here (optional)
└── README.md
```

## 🎵 Adding the music ("Coming Up Roses" by Harry Styles)

For copyright reasons the song is **not** included. Use a copy you legally own (for example one you bought).

1. Put your file in `assets/audio/`.
2. Name it exactly **`coming-up-roses.mp3`**
   (or a different name, then change the `src` in `index.html`, in the `<audio id="bgm">` block near the bottom).
3. Done. The player loops the song, has play/pause and mute, and shows an animated visualizer.

Notes:
- Music starts only after Claire clicks **"Open Your Little Surprise ♡"** or the play button. Browsers block autoplay, so this is expected.
- If the file is missing, the site still works and the player politely says to add the audio file.
- Keep the file reasonably small (a 128 to 192 kbps MP3 is fine). GitHub rejects single files over 100 MB.
- Heads up: GitHub Pages serves your files publicly, so anyone with the link could download the audio file. If you'd rather not host the song, an authorized embed (e.g. Spotify) is the alternative.

## ✏️ Easy edits

| I want to change... | Where |
|---|---|
| The love letter | `index.html`, search for `EDIT THE LETTER` |
| About Claire text | `index.html`, section `id="about"` |
| Add her photo | Put `claire.jpg` in `assets/images/`, then uncomment the `<img>` line in the About section |
| Colors | top of `css/style.css` (the `:root` block) |
| Klerkler tease lines | `js/script.js`, the `teaseLines` list |
| Floating hearts | `js/script.js`, the `SYMBOLS` list |

## 🚀 Upload to GitHub

You need a free account at [github.com](https://github.com).

**Option A: in the browser (easiest)**
1. Click **+** (top right) → **New repository**.
2. Name it, for example `for-claire`. Choose **Public**. Click **Create repository**.
3. Click **uploading an existing file**.
4. Drag in the **contents** of the `claire-website` folder (`index.html`, `css`, `js`, `assets`, `README.md`). Index.html must end up at the top level, not inside another folder.
5. Click **Commit changes**.

**Option B: with Git**
```bash
cd claire-website
git init
git add .
git commit -m "For my Bibib"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/for-claire.git
git push -u origin main
```

## 🌐 Turn on GitHub Pages

1. In your repository, open **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, pick **main** and the folder **/ (root)**, then click **Save**.
5. Wait 1 to 3 minutes and refresh the Pages screen.

## 🔗 Your website address

```
https://YOUR-USERNAME.github.io/for-claire/
```

Send her that link. It works on phones, tablets and computers. If you update files later, commit the change and the site refreshes in a minute or two.

## Troubleshooting

- **404 page:** check `index.html` is at the root of the repo and Pages is set to `main` / root.
- **No music:** file name must match exactly (`coming-up-roses.mp3`, lowercase). Press the ▶ button once.
- **Changes not showing:** hard refresh (Ctrl/Cmd + Shift + R).
- **Fonts look different offline:** the Google Fonts load online; the site falls back to nice default fonts without them.

Made with love ♡
