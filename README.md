# Private Credit AI — Site Setup & Operations Guide

## EmailJS Setup

All form submissions are handled by EmailJS — no backend required.

### Step 1: Create an EmailJS account
Go to [emailjs.com](https://www.emailjs.com) and sign up for a free account.

### Step 2: Add an email service
In the EmailJS dashboard, go to **Email Services** → **Add New Service**.  
Connect your preferred email provider (Gmail, Outlook, SMTP, etc.).  
Note the **Service ID** (e.g. `service_abc123`).

### Step 3: Create an email template
Go to **Email Templates** → **Create New Template**.

Design your notification email. Use these template variables (they map to form field names):
- `{{name}}` — submitter's full name
- `{{email}}` — work email
- `{{company}}` — company name
- `{{role}}` — selected role
- `{{interest}}` — selected interest / subject
- `{{page}}` — which page the form was submitted from
- `{{submitted_at}}` — ISO timestamp

Set the **To Email** field in the template to both partner email addresses (comma-separated or use EmailJS's CC field). Email addresses live in the template — never in code.

Note the **Template ID** (e.g. `template_xyz456`).

### Step 4: Get your Public Key
Go to **Account** → **General** → copy your **Public Key**.

### Step 5: Update main.js
Open `assets/main.js`. The first three lines contain the constants:

```js
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← replace
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← replace
```

Replace each placeholder. These are the only lines you need to change — all four forms on the site use the same constants.

---

## SEO Fields (seo.json)

`seo.json` documents the intended SEO values for every page. It is a reference file — the actual `<title>` and `<meta description>` tags are written directly in each HTML file's `<head>`.

When updating page titles or descriptions:
1. Update `seo.json` (the source of truth)
2. Apply the same change to the corresponding HTML file's `<title>` and `<meta name="description">` tags
3. Also update the `og:title` and `og:description` Open Graph tags

---

## Deploying to GitHub Pages

### First deploy
1. Push the repo to GitHub (ensure `index.html` is in the root)
2. In the repo settings → **Pages** → set source to **Deploy from a branch** → select `main` → folder `/` (root)
3. GitHub Pages will publish at `https://yourusername.github.io/repo-name/`

### Custom domain (privatecreditai.com)
1. In your domain registrar's DNS settings, add:
   - `A` record → `185.199.108.153`
   - `A` record → `185.199.109.153`
   - `A` record → `185.199.110.153`
   - `A` record → `185.199.111.153`
   - `CNAME` record → `www` → `yourusername.github.io`
2. In GitHub Pages settings → **Custom domain** → enter `privatecreditai.com`
3. Check **Enforce HTTPS** once the certificate issues (can take up to 24 hours)

### Ongoing deploys
Push to `main`. GitHub Pages rebuilds automatically within ~60 seconds.

---

## Adding a Blog Post

1. Duplicate an existing post file from `blog/posts/`
2. Rename it using a descriptive slug (e.g. `covenant-monitoring-best-practices.html`)
3. Update every field in the `<head>`:
   - `<title>`
   - `<meta name="description">`
   - `<link rel="canonical">`
   - All `og:` tags
   - The Article schema `datePublished`, `dateModified`, `headline`, `description`
4. Replace the post content — headline, subheadline, article body
5. Add a new card to `blog/index.html` following the existing card pattern
6. Commit with message format: `content: add post [slug]`

---

## Commit Message Format

```
feat: [description of new feature]
fix: [description of bug fix]
content: [description of content change]
```
