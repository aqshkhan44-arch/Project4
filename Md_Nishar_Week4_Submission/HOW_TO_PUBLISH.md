# Website publish karne ka guide (GitHub Pages)

Official guide (isi ka link document mein dena hai):
https://docs.github.com/en/pages/quickstart

Ye saare steps tumhe apne account se karne honge. Zip mein `site/` folder ready hai.

## Step 1: GitHub account banao (free)
1. github.com kholo, **Sign up** par click karo.
2. Email, password aur username daalo, email verify karo.
3. Username socho-samajh ke rakhna, kyunki wahi tumhare link mein dikhega.

## Step 2: Nayi repository banao
1. Upar right mein **+** → **New repository**.
2. Repository name: `md-nishar-portfolio` (ya koi bhi naam).
3. **Public** select karo (free GitHub Pages ke liye zaroori hai).
4. "Add a README" ko **tick mat karo** (README hamare `site/` folder mein pehle se hai).
5. **Create repository** dabao.

## Step 3: Files upload karo
1. Naye repo ke page par **uploading an existing file** link dabao.
2. `site/` folder ke **andar ki files** drag karo: `index.html`, `style.css`, `script.js`, `README.md` aur `images` folder.
   - Dhyan: `site` folder ko khud mat daalna. `index.html` repo ke sabse upar (root mein) dikhna chahiye.
3. Neeche **Commit changes** dabao.

## Step 4: GitHub Pages ON karo
1. Repo mein **Settings** → left side mein **Pages**.
2. **Build and deployment** mein Source: **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. 1-2 minute ruko, page refresh karo. Upar link aa jayega, jaisa:
   `https://TUMHARA-USERNAME.github.io/md-nishar-portfolio/`

## Step 5: Live link test karo
- **Laptop:** link kholo. Check karo: 3 cards side by side, dark mode button, email error, back to top button.
- **Phone:** wahi link phone ke browser mein kholo. Check karo: cards ek ke neeche ek, kuch side mein cut na ho.
- Agar images ya style nahi dikh rahi: file names same hone chahiye (`style.css`, `script.js`, `images/...`), aur `index.html` root mein ho.

## Step 6: PageSpeed Insights
1. pagespeed.web.dev kholo, apna live link daalo, **Analyze** dabao.
2. **Mobile** aur **Desktop** dono tab ke 4 scores note karo: Performance, Accessibility, Best Practices, SEO.
3. Har tab ka screenshot lo (poora score wala hissa).
4. Jo score aaye wahi likhna. Score badal sakta hai, isliye test ki date bhi likh do.

## Step 7: Document bharo
1. `Week4_Publish_Submission.docx` kholo.
2. **Yellow wali jagah** bharo: repository link, live link, laptop/phone results, PageSpeed scores, screenshot (Insert → Picture).
3. Sabse upar wali "delete this line" wali line hata do.
4. File → Save As → PDF bhi bana sakte ho.
5. Submit karne se pehle dono links ek baar naye tab mein khol ke check karo.
