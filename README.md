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

## Known limitations
- The contact form is a front-end demonstration. It validates the fields and displays feedback, but does not send or store messages.
- The project has no backend, database, or connected external service.
- Project descriptions and images are static portfolio content.
- The selected theme is kept in React state and resets to light mode when the page is reloaded.
