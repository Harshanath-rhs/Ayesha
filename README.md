# 💕 Sudu Menika – Romantic Proposal

A sweet, interactive love proposal built with pure HTML, CSS & JavaScript.

---

## 📁 Files You Need

| File | Purpose |
|------|---------|
| `index.html` | Main page |
| `style.css` | All styling |
| `script.js` | All interactivity |
| `photo1.jpeg` | **Your couple photo** – add this! |
| `romantic.mp3` | Background romantic music – add this! |
| `pop.mp3` | Button pop sound – add this! |

---

## 🚀 GitHub Pages Setup

1. Create a new **public** GitHub repo (e.g. `sudu-menika`)
2. Upload all files above to the repo root
3. Go to **Settings → Pages → Source: main branch / root**
4. Your URL will be: `https://yourusername.github.io/sudu-menika`

---

## 🎵 Adding Sounds

You need two free audio files:

### Option A – Free sources
- **romantic.mp3** – Search "romantic piano background music free download" on [pixabay.com](https://pixabay.com/music/)
- **pop.mp3** – Search "bubble pop sound effect" on [mixkit.co/free-sound-effects](https://mixkit.co/free-sound-effects/)

### Option B – Use your own
Just rename any `.mp3` file to `romantic.mp3` and `pop.mp3`.

---

## 📊 Google Sheets Setup (Record Answers)

### Step 1 – Create a Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new sheet
2. Name it anything you like (e.g. "Sudu Menika Answers")

### Step 2 – Open Apps Script
1. In your Google Sheet, click **Extensions → Apps Script**
2. Delete any existing code
3. Copy & paste the entire contents of `google-apps-script.js` into the editor
4. Click **Save** (💾)

### Step 3 – Deploy as Web App
1. Click **Deploy → New deployment**
2. Click the gear icon ⚙️ next to "Type" → Select **Web app**
3. Set:
   - Description: `Sudu Menika Love Tracker`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. Click **Authorize access** → Choose your Google account → Allow
6. **Copy the Web App URL** – it looks like:
   `https://script.google.com/macros/s/XXXXXXXXXXXX/exec`

### Step 4 – Connect to your site
1. Open `script.js`
2. Find line 7:
   ```js
   const SHEET_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";
   ```
3. Replace with your URL:
   ```js
   const SHEET_URL = "https://script.google.com/macros/s/XXXXXXXXXXXX/exec";
   ```
4. Save and push to GitHub

---

## 💌 Customizing

- **Name / text**: Edit the text inside `index.html`
- **Colors**: Edit CSS variables at the top of `style.css`
- **Heart count**: Change `30` in `launchHearts(cx, cy, 30)` in `script.js`
- **Music volume**: Change `0.4` in `script.js` line `music.volume = 0.4`

---

## 📱 Mobile Friendly?

Yes! The No button runs away from finger touches on mobile too 😄

---

Made with 💖 for Sudu Menika
