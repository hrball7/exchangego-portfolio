# ExchangeGo Portfolio — Helaina-Rose Ball

Single-page case study portfolio for the **Collaborative Itinerary Mapper** section of ExchangeGo.

---

## Files

```
exchangego-portfolio/
├── index.html    ← All content & structure (edit here)
├── style.css     ← All styles (colours, fonts, layout)
├── main.js       ← Scroll animations, nav, embed loader
├── images/       ← Create this folder & add your screenshots
│   ├── screen-1.png
│   ├── screen-2.png
│   ├── screen-3.png
│   └── screen-4.png
└── README.md
```

---

## Editing content

Every editable section in `index.html` is marked with a `✏️ EDIT:` comment.

Key things to update:
- **Your name, role, year** — search for `✏️ EDIT` in index.html
- **Overview text** — in the `#overview` section
- **Research Google Doc** — see below
- **Screenshots** — see below
- **Process steps** — in the `#process` section
- **Reflection** — in the `#reflection` section

---

## Adding your Google Doc (Research section)

1. Open your Google Doc
2. Go to **File → Share → Publish to web**
3. Click the **Embed** tab
4. Copy the URL from the `src="..."` part of the embed code
5. Open `main.js` and paste it as the value of `RESEARCH_DOC_URL`:

```js
const RESEARCH_DOC_URL = 'https://docs.google.com/document/d/YOUR_DOC_ID/pub?embedded=true';
```

---

## Adding screenshots

1. Create an `images/` folder in the project root
2. Export your Figma screens as PNG or JPG
3. Name them `screen-1.png`, `screen-2.png`, etc. (or update the `src` in index.html)
4. To add more screens, copy a `.screen-card` block in `index.html`

---

## Running locally in VS Code

1. Install the **Live Server** extension (ritwickdey.LiveServer)
2. Right-click `index.html` → **Open with Live Server**
3. Opens at `http://127.0.0.1:5500`

---

## Publishing to Vercel via GitHub

### Step 1 — Push to GitHub

```bash
# In VS Code terminal (Ctrl+` or Cmd+`)
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Or use VS Code's built-in Source Control panel (the branch icon in the sidebar).

### Step 2 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/log in with GitHub
2. Click **Add New → Project**
3. Import your GitHub repo
4. Leave all settings as default (Vercel detects it's a static site automatically)
5. Click **Deploy**
6. You'll get a live URL like `https://your-repo-name.vercel.app` in ~30 seconds

### Step 3 — Update your site

Every time you push to GitHub (`git push`), Vercel automatically redeploys. No extra steps needed.

---

## Colours (easy to change)

Open `style.css` and edit the `:root` block at the top:

```css
:root {
  --bg:          #F7F5F0;   /* page background */
  --accent:      #2B4D3A;   /* green accent (section labels, takeaway box) */
  --accent-warm: #C8773A;   /* warm orange (hero italic title) */
  ...
}
```
