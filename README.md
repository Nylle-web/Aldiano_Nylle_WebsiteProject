# Nylle B. Aldiano | Personal Portfolio

## Website title
Nylle B. Aldiano | Portfolio

## Student
Nylle B. Aldiano

## Concept and purpose
This responsive portfolio introduces Nylle, an Information Technology student seeking internship opportunities. It is intended for recruiters, instructors, and internship coordinators who want to learn about Nylle's background and review examples of their work.

Visitors can explore the profile, skills, education, experience, and projects; switch between light and dark themes; and use the contact form to try its input validation.

## Features
- Single-page navigation with a responsive mobile menu
- Light and dark theme toggle
- Profile, skills, education, and experience sections
- Project gallery with image previews and detail dialogs
- Responsive layouts using CSS Grid, Flexbox, and media queries
- Reusable React project-card component
- Contact form with required-field and email validation

## Tools and technologies
- HTML5
- CSS3 (Grid, Flexbox, CSS variables, and media queries)
- JavaScript
- React and JSX
- Vite
- npm

## Open and run locally

**Prerequisite:** Install Node.js, which includes npm.

1. Open a terminal in the project directory containing `package.json`.
2. Install the project dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite in your browser (usually `http://localhost:5173/`).
5. To stop the server, press `Ctrl+C` in the terminal.

To create a production build, run `npm run build`. To preview that build locally, run `npm run preview` and open the URL Vite prints.

## Deploy to GitHub Pages

The project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It builds the site and publishes it to GitHub Pages whenever you push to the `main` branch.

1. Choose the project directory containing `package.json`, `vite.config.js`, `src/`, and `public/` as your repository's root. Create a new repository on GitHub. You can make it public or private, subject to your GitHub Pages plan.
2. From a terminal opened in that directory, connect the project to the new repository and push the `main` branch. Replace the URL with your own:

   ```sh
   git init -b main
   git add .
   git commit -m "Set up portfolio website"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   If Git is already initialized or an `origin` remote already exists, skip `git init` or `git remote add` as appropriate.
3. On GitHub, open the repository and go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for the **Deploy to GitHub Pages** workflow to finish successfully.
5. Open the published URL shown in the workflow or in **Settings → Pages**. For a project repository, it is usually `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
6. To publish updates, commit your changes and push them to `main`. The workflow will deploy them automatically.

The Vite config detects the GitHub repository name during the Actions build and sets the correct site path. Local image and favicon paths also use that base path, so they work on the deployed site.

## Known limitations
- The contact form is a front-end demonstration. It validates the fields and displays feedback, but does not send or store messages.
- The project has no backend, database, or connected external service.
- Project descriptions and images are static portfolio content.
- The selected theme is kept in React state and resets to light mode when the page is reloaded.
