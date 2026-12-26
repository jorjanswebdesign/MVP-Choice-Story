# MVP Choice Story

Mobile-first multiple choice light novel game. Read a scene, choose A-D, stats change, unlock different endings.

Playable story: **Nazarick War | Volume 16: Epilogue**
Source video: https://www.youtube.com/watch?v=C9gRN3BEdM0&list=PLBzp9rhGE5rWYQiHo-XxtuFu0Pwa5W_gt&index=35

## Features
- Landing page with featured stories
- Hamburger drawer with light novel choice stories list
- Login / Signup via Google (Supabase Auth)
- Image per story scene
- A-D multiple choices with result explanation
- Stats: Power, Fear, Loyalty, Resources
- Multiple endings, restart, continue, favorites

## Tech Stack
- React + Vite + Tailwind CSS
- Supabase Auth (Google) + Postgres
- Vercel hosting

## Project Structure
```text
mvp-choice-story/
  public/
    images/          # story / scene images
  src/
    components/      # Header, HamburgerDrawer, ChoiceButton, StatsBar
    pages/           # Landing, StoryDetail, Play, Login, Ending
    data/stories.js  # stories + scenes JSON
    lib/supabase.js
    App.jsx
    main.jsx
    index.css
  index.html
  package.json
  vite.config.js
  vercel.json
  .env.example
  README.md
```

## Local Development (PowerShell)
```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```
Open http://localhost:5173

## Environment Variables
Create `.env.local` locally and add the same in Vercel > Project > Settings > Environment Variables:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Never put `service_role` key in frontend / Vercel `VITE_` variables.

## Supabase Google Login Setup
1. Supabase Dashboard > Authentication > Providers > Google > Enable
2. Add Google Client ID + Client Secret from Google Cloud Console
3. Authentication > URL Configuration:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs:
     - `http://localhost:5173/**`
     - `https://your-app.vercel.app/**`
4. Google Cloud Console > OAuth Client > Authorized redirect URI:
   - `https://your-project.supabase.co/auth/v1/callback`

Login code:
```js
import { supabase } from './lib/supabase'
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: { redirectTo: window.location.origin }
})
```

## Database (optional, for saved progress)
```sql
create table progress (
  user_id uuid references auth.users primary key,
  story_id text,
  scene_id text,
  stats jsonb,
  updated_at timestamptz default now()
);
alter table progress enable row level security;
create policy "own progress" on progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

## Deploy to Vercel
### Option A: GitHub (recommended)
```powershell
git init
git add .
git commit -m "MVP Choice Story vercel ready"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mvp-choice-story.git
git push -u origin main
```
Then Vercel > Add New Project > Import repo > Deploy.
Framework Preset: **Vite** (auto-detected)

### Option B: Vercel CLI
```powershell
npm i -g vercel
vercel
vercel --prod
```

## Vercel Settings
| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Root Directory | `./` |

`vercel.json` in this repo handles SPA routing so refresh on `/play`, `/login`, etc. does not 404.

## Add a New Story
Edit `src/data/stories.js`:
```js
{
  id: "new-story",
  title: "New Story",
  genre: "Dark Fantasy",
  cover: "/images/new-story.jpg",
  scenes: {
    start: {
      title: "Chapter 1",
      image: "/images/scene1.jpg",
      text: "Story text...",
      choices: [
        { letter: "A", text: "Attack", result: "You win...", next: "scene2",
          effects: { power: 10, fear: 20, loyalty: 0, resources: -10 } }
      ]
    }
  }
}
```

## Roadmap
- [ ] Chapter 6 as Chapter 1, Epilogue as Chapter 2
- [ ] More playable stories
- [ ] Premium unlock
- [ ] Admin story editor

## License
MVP / personal project. Fan-made story adaptation for entertainment. Support the original light novel creator.
