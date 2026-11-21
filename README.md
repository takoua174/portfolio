# Takoua Ayadi — Portfolio

A data-driven portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide React** and **Framer Motion**.
All content lives in `src/data/*.ts`. The React components only render that data, so you never edit a component to update your content.

```text
src/
├── app/                 # routes: / and /projects/[slug]
├── components/          # layout/, sections/, projects/, ui/  (presentation only)
├── data/                # profile.ts, projects.ts, skills.ts, experience.ts, education.ts, navigation.ts
├── types/index.ts       # all TypeScript schemas
└── lib/utils.ts
public/
├── images/profile/      # your avatar / photo
├── images/projects/     # project screenshots
├── images/skills/       # optional skill icons
└── resume.pdf           # your CV (you add this file)
```

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run typecheck    # TypeScript check
```

## First things to do

1. Fill `email`, `githubUrl`, `linkedinUrl` in `src/data/profile.ts` (they are hidden while empty).
2. Put your photo/avatar in `public/images/profile/` and set its path in `profile.ts` (until then, your initials are shown).
3. Put your CV at `public/resume.pdf`.
4. Set `siteUrl` in `profile.ts` after your first Vercel deploy (used for SEO / sitemap).
5. Review `status` and `year` of each project and set the `status` of each skill (none is set by default).

## Projects (`src/data/projects.ts`)

### Add a project
Append an object to the `projects` array, then add its images:

```ts
{
  id: "my-app",
  slug: "my-app",                       // URL: /projects/my-app (detail page is generated automatically)
  title: "My App",
  shortDescription: "One sentence for the card.",
  fullDescription: "Longer text for the detail page.",
  categories: ["AI & ML", "Full-Stack"], // filters are derived from these, nothing else to edit
  technologies: ["Next.js", "FastAPI"],
  mainImage: { src: "/images/projects/my-app/home.png", alt: "Home screen of My App" },
  images: [{ src: "/images/projects/my-app/chat.png", alt: "Chat screen" }],
  githubUrl: "https://github.com/you/my-app",   // optional
  liveUrl: "https://my-app.vercel.app",         // optional
  featured: true,                                // shows in "Featured Projects"
  status: "completed",   // "production" | "completed" | "in-progress" | "prototype" | "archived"
  year: 2027,            // optional
  keyFeatures: ["Feature A", "Feature B"],                                  // optional
  challenges: [{ challenge: "Slow queries", solution: "Added an index" }],  // optional
  details: [{ label: "Role", value: "Backend developer" }],                 // optional
},
```

Save screenshots in `public/images/projects/my-app/`. Missing images fall back to a neutral tile.

### Edit / remove a project
Edit or delete its object in `projects.ts`. Its card and detail page appear or disappear automatically.

## Skills (`src/data/skills.ts`)

```ts
// Add a skill to an existing category
{ category: "Backend", items: [ ..., { name: "Go", status: "currently-learning" } ] }

// Change a learning status: edit the value
{ name: "RAG", status: "practicing" }   // "familiar" | "practicing" | "proficient" | "currently-learning"

// Add a new category (appears automatically)
{ category: "Mobile", items: [{ name: "Flutter" }] }

// Optional extras
{ name: "Python", icon: "/images/skills/python.svg", description: "Used daily", proficiencyLabel: "Daily driver" }
```

`status` is optional and never assigned automatically. The legend above the grid only lists statuses you actually use.

## Experience & education
- Add entries to `src/data/experience.ts` (`startDate` / `endDate` are `"YYYY-MM"`; use `"present"` for ongoing). They are sorted newest first.
- Add degrees, certifications or trainings to `src/data/education.ts` (`kind: "degree" | "certification" | "training"`).

## Personal information, avatar and CV
- All personal info: `src/data/profile.ts` (name, title, intro, about paragraphs, links, availability, PFE start date).
- Avatar: copy the file to `public/images/profile/` (e.g. `avatar.png`), then set `image.src` in `profile.ts`. Adjust `objectPosition` (e.g. `"50% 20%"`), `zoom` (e.g. `1.15`) and `shape` (`"circle"` or `"rounded"`) to change the crop.
- CV: replace `public/resume.pdf`. If it is missing, the Download CV button shows a message telling you where to put it.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

Later updates: edit data files → `git add . && git commit -m "Update portfolio" && git push`.

## Deploy on Vercel

1. Push the repo to GitHub.
2. On vercel.com: **Add New → Project**, import the repo (framework preset: Next.js, defaults are fine).
3. Click **Deploy**. No environment variables are needed.
4. Every `git push` to `main` redeploys automatically. Optionally set `siteUrl` in `profile.ts` to your Vercel/custom domain.
