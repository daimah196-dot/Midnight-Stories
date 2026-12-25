# DAI AI Stories — Vercel deployment

## File layout
- `public/index.html`: halaman aplikasi
- `api/roleplay.js`: endpoint AI `/api/roleplay`
- `package.json`: dependency OpenAI
- `vercel.json`: konfigurasi Vercel

## Deploy
1. Upload/replace these files in the GitHub repository root, preserving the folders.
2. In Vercel Project Settings → Environment Variables, add:
   - Name: `OPENAI_API_KEY`
   - Value: your OpenAI API key
   - Environments: Production, Preview, Development (as needed)
3. Redeploy the project.

Do not put the API key in `index.html` or commit it to GitHub.
