<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <img src="assets/readme/hero-light.svg" alt="Smart Notes: write it rough, AI makes it read well" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js%2015-16181d?style=flat-square" alt="Next.js 15">
  <img src="https://img.shields.io/badge/Firebase-16181d?style=flat-square" alt="Firebase">
  <img src="https://img.shields.io/badge/LangChain-16181d?style=flat-square" alt="LangChain">
  <img src="https://img.shields.io/badge/Gemini-16181d?style=flat-square" alt="Gemini">
</p>

<p align="center">A note-taking app that cleans up your writing and suggests a title. Built for an internship assignment at PocketClass.</p>

<p align="center"><a href="https://pocketclass-intern-assignment.vercel.app/"><b>Open the app</b></a></p>

<img src="assets/readme/site.png" alt="The Smart Notes home page" width="100%">

| | |
|---|---|
| **Refine** | Rewrites a rough note clearly and keeps the meaning |
| **Title** | Suggests one from what you wrote |
| **Sync** | Saved notes update live through Firestore |
| **API** | A small FastAPI service with the same two features, in `backend/` |

<details>
<summary><b>Run it locally</b></summary>

<br>

Put your Firebase project's `NEXT_PUBLIC_FIREBASE_*` values and a `GOOGLE_API_KEY` for Gemini in `.env.local` first. The key stays on the server.

```bash
git clone https://github.com/Tushar-exists/Pocket-Class.git
cd Pocket-Class
npm install
npm run dev      # http://localhost:3000
```

</details>

---

<p align="center"><sub>Built by <a href="https://github.com/Tushar-exists">Tushar Kumar Bhushan</a></sub></p>
