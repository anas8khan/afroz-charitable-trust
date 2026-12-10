# Afroj Charitable Trust – Website

Website for **Afroj Charitable Trust** (Reg. No. 10949/1310, Indian Trusts Act 1882, est. 2013), Chouparan, Hazaribagh, Jharkhand, serving villages across Jharkhand and Bihar. It is built to explain **what the trust does, how it works and its impact**, so CSR teams and donors can decide to fund it quickly.

Live site: https://afrojcharitabletrust.org/ (GitHub Pages with a custom domain registered at GoDaddy)

## Page structure

| Section | Purpose for CSR funders |
|---|---|
| Top bar | Registration facts up front (Reg. No., Act, 12A/80G, CSR-1), official email, phone, social media icons, EN/हिंदी switch |
| Hero | Real field photo, 'Small acts in every village, big changes in every life' headline, all programmes in one line, CSR call to action, impact card |
| Impact numbers | 74,344+ free surgeries since 2013, 6,254 in 2025–26, 1,00,000+ patients/year, 93% surgeries free, 50,000+ students, 10,000+ trees |
| Who we are | Origin story (2011 survey → 2013 registration → own hospital), 3 centres, govt. support |
| Our journey | Zig-zag timeline: 2011 survey, 2013 trust + doorstep camps, own hospital, 2015 school screening, 2017 One Eye One Tree, 2018 Save Environment, 2019 Blanket of Light, 2025–26, goal |
| Secretary's message | Summary of Md. Imran Khan's message |
| How we work | Identify → Screen → Counsel → Treat → Follow up → Reconnect (community-to-care pathway) |
| Our work | 6 running programmes with "since" year, Schedule VII tag and key metric, plus "Beyond eye care" |
| Dristy Eye Hospital | Clinical quality indicators, services, medical team |
| CSR alignment | Programme → Schedule VII clause → SDG mapping table |
| Where we work | 10 districts: Hazaribagh, Chatra, Koderma, Giridih, Ramgarh, Latehar (Jharkhand); Gaya, Nawada, Jehanabad, Arwal (Bihar); centres and camp villages |
| Stories of change | Featured Kabilash Devi story + beneficiary quotes with photos |
| From the field | Auto-scrolling gallery of real photos |
| From our blog | The 3 latest blog articles with a link to the full blog |
| CSR partnership | "Close the gap" meter (6,254 of 10,000), why partner, 6 funding options, process, 2026–30 roadmap, proposal request |
| Partners | DBCS/NPCBVI, Ayushman Bharat, Dristy Eye Hospital, "Your company" |
| Transparency & governance | Registration numbers, audited fund use, documents, compliance, trustees, hospital disclosure |
| Get involved | Corporates, individual donors (Razorpay), volunteers, spread the word |
| Contact | CSR contact person and enquiry form (all fields required; sent to csr@afrojcharitabletrust.org – see below) |

Other pages: **Blog** (`/blog/`, all articles) and one page per article (`/blog/<slug>/`). Tagline under the logo: **Small Act… Act Impact** (logo image `public/assets/logo.png` and the header text).

Inspired by what works for established NGOs such as NBJK (focus areas, impact numbers, stories, partners, governance, get-involved paths), adapted for corporate CSR decision makers.

## Content sources

- **Trust and hospital records (2025–26)** – surgery figures, journey, Secretary's message, care pathway, clinical quality indicators, services, doctors, Kabilash Devi story, CSR opportunities, 2026–30 roadmap, compliance, registration numbers and contact.
- **Audit reports FY 2021–22 to 2023–24** – "₹3.3 crore spent in FY 2023–24, over 90% on hospital and patient care", activity list under "Beyond eye care", registered office address.
- Other programme figures (school screening, doorstep camps, trees, blankets) come from the existing trust/hospital content.

## Language

`EN | हिंदी` switch in the top bar. Every English string in the components is wrapped in `t("…")`; the English text is the key and Hindi translations live in `src/i18n/hi.js`. Anything not translated falls back to English. The choice is remembered, and `?lang=hi` opens the Hindi version directly. When you change English text in a component, update the matching key in `src/i18n/hi.js`.

## Contact details, social media and enquiry form

All shared details live in `src/config.js`:

- `OFFICIAL_EMAIL` – csr@afrojcharitabletrust.org, used in the top bar, contact section, enquiry form and footer.
- `SOCIAL_LINKS` – Facebook, Instagram and LinkedIn icons (with the trust's profile links) shown in the top bar and footer. To add another network, add an entry here with an icon defined in `src/components/SocialLinks.jsx` (X and YouTube icons are already there).

The CSR enquiry form (all fields required) sends submissions to csr@afrojcharitabletrust.org through [Web3Forms](https://web3forms.com).

> **Status: Web3Forms setup is pending.** Until the access key is added, submitting the form opens the visitor's email app with the enquiry already addressed to csr@afrojcharitabletrust.org, so no enquiries are lost. Once the key is set, the form sends directly without opening an email app.

1. Create a free access key at web3forms.com using **csr@afrojcharitabletrust.org**. Web3Forms only delivers to the email the key was created for.
2. Local development: copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY`.
3. GitHub Pages: add a repository variable `VITE_WEB3FORMS_KEY` (Settings → Secrets and variables → Actions → Variables), then re-run the deploy workflow.

## Blog – adding, editing and deleting articles (admin guide)

Admins manage the blog in a web admin panel – no coding needed:

**https://afrojcharitabletrust.org/admin/**

### One-time setup for each admin

1. The admin needs a GitHub account with write access to this repository (repository owner: Settings → Collaborators → Add people).
2. Open the admin panel and click **Sign In Using Access Token**. The dialog links to GitHub's token page with the right permission pre-selected. Alternatively create a *fine-grained token* yourself: Repository access → only `anas8khan/afroz-charitable-trust`; Permissions → **Contents: Read and write**.
3. Paste the token. The browser remembers it; sign in again when the token expires.

### Add an article

1. Open **Blog** and click **New**.
2. Fill in the title, publish date, category, cover photo (upload a photo – it is resized and converted to WebP automatically), photo description, short summary and the article text. Use the editor toolbar for headings, bullet lists, quotes, links and photos inside the article.
3. Optional: open **Hindi version** and add the Hindi text. Any Hindi field left empty shows the English text on the Hindi site.
4. Click **Save**. The website updates in about 1–2 minutes (GitHub Actions rebuilds it).

### Edit, hide or delete an article

- **Edit:** open the article, change it, **Save**.
- **Hide without deleting:** switch off **Show on website** and save.
- **Delete:** open the article and choose **Delete Entry** (in the editor's menu), or select it in the list and delete. The article and its page are removed at the next rebuild.

The newest articles (by publish date) appear first; the home page shows the latest three.

### How it works (for developers)

- Each article is a JSON file in `content/blog/<slug>.json`; the file name is the URL slug. Photos go to `public/assets/img/`.
- The admin panel is [Sveltia CMS](https://sveltiacms.app) (compatible with Decap/Netlify CMS), configured in `public/admin/config.yml`. Every save/delete is a commit to `main`, which triggers the deploy workflow.
- Sign-in uses GitHub access tokens because GitHub Pages has no login server. For a one-click "Sign in with GitHub" button, deploy [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) and set `base_url` in the config.
- `src/blog/normalize.js` reads the files for the site and the build. Category labels (EN/हिंदी) and colours are set in `CATEGORIES` there and must match the category options in `config.yml`.
- The build writes a real HTML page for `/blog/` and every article (with its own title, description and preview image) plus `404.html`, so links work on GitHub Pages.

## Before launch – details to fill in

Partnership options show a funding unit (per 100 surgeries, per camp series, etc.) instead of fixed prices; budgets go in the project proposal.

- [ ] CSR proposal PDF and downloadable impact report
- [ ] **Pending:** Web3Forms access key for csr@afrojcharitabletrust.org (see above – the form uses the email-app fallback until then)
- [ ] Review the starter blog articles (written from facts on this website) and their publish dates; delete the "test" article
- [ ] Add blog admins as repository collaborators
- [ ] A photo of Kabilash Devi (with consent) for the featured story
- [ ] Partner/supporter logos and any CSR partner testimonials
- [ ] Professional photo of Md. Imran Khan in formal wear (current photo has a studio background added)
- [ ] Hindi review by a native speaker
## Tech

React 18 + Vite. Photos in `public/assets/img/` are real photos from the trust's programmes and hospital (including the Drivers' Day eye camp, `drivers-camp-*.jpg`), resized for fast loading.

```bash
npm install      # install dependencies
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # preview the production build
```

- `src/pages/` – Home, Blog, article and 404 pages; `src/routes.js` – URL → page and base-path helpers
- `src/components/` – one component per page section (`TopBar`, `Header`, `Hero`, …, `BlogTeaser`, `Contact`, `Footer`)
- `src/blog/` + `content/blog/` – blog loader and article files; `public/admin/` – blog admin panel
- `src/i18n/` – language context (`t()`) and Hindi dictionary
- `src/styles.css` – all styles

Deployment: `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on every push to `main` (including blog changes saved in the admin panel). In the repository's Settings → Pages, **Source** is **GitHub Actions** and the **custom domain** is `afrojcharitabletrust.org` with HTTPS enforced. `base` (`/`) and `SITE_URL` in `vite.config.js`, the `og:image` URL in `index.html` and the URLs in `public/admin/config.yml` all use `https://afrojcharitabletrust.org/`.

### Domain (GoDaddy DNS)

The domain uses GoDaddy's default nameservers. DNS records pointing it to GitHub Pages:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `anas8khan.github.io` |

`www.afrojcharitabletrust.org` redirects to `afrojcharitabletrust.org` automatically. Email records (MX) for `csr@afrojcharitabletrust.org` are separate and must not be removed when editing these.
