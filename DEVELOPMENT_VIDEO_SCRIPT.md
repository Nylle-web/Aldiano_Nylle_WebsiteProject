# Simple Video Script: My Portfolio Website

**Length:** About 8–10 minutes  
**Tip:** Use this as a guide. Speak naturally and change any words that do not sound like you.

## Before recording

- Show your real work. Do not make up a problem or pretend you recorded work you did not do.
- The project rules ask for examples of inline, internal, and external CSS; a CSS ID selector; and `var`, `let`, and `const`. The current project has external CSS, one inline style, and uses `const`. It does not show an internal style block, a CSS ID selector, or `var` and `let`. Add examples if your instructor requires them. Do not say they are in the project unless they are.
- In the testing section, talk about a real issue you found. If there was no issue, show a real test you did instead.
- Check that you are comfortable showing any personal details on screen.

## 1. Introduction — 0:00–0:30

**Show:** Your face, then a short look at the website.

**Say:**

“Hi, I’m Nylle. This is my personal portfolio website. It helps people learn about me, see my projects, and contact me. I’ll show how I made it and how its main features work.”

## 2. My idea and plan — 0:30–1:30

**Show:** The Home, About, Projects, and Contact sections. Show your sketch if you made one.

**Say:**

“I made this website for people like recruiters, teachers, and internship coordinators. They can use it to learn about my skills, education, and projects.

“Visitors can do three main things: learn about me, open a project to see more information, and fill in the contact form. The page has four sections: Home, About, Projects, and Contact. It also has a button to change between light and dark colors.”

## 3. How the page is set up — 1:30–2:30

**Show:** `index.html`, `src/main.jsx`, and the components folder.

**Say:**

“This project uses React and Vite. In `index.html`, there is a space called `root`. In `main.jsx`, React puts the website into that space.

“I split the page into smaller parts called components. For example, `Header` makes the top menu, and `Home` makes the first section. I also have parts for About, Projects, and the footer.

“I use HTML tags like `header`, `main`, `section`, and `article`. These tags help explain what each part of the page is for. I use headings to organize the text and lists to show skills and project details. The pictures have descriptions called alt text. Alt text helps people who cannot see the image understand what it shows.”

## 4. How I styled it — 2:30–3:45

**Show:** `src/style.css`. Show the color variables, grid/flex rules, dark theme, and mobile rules.

**Say:**

“Most of the design is in `style.css`. CSS changes how the page looks. A selector chooses what to style. For example, `.site-header` chooses the top menu. Things like color, space, and size are set with CSS properties.

“Near the top, I made color variables. These are named colors I can reuse, so I do not have to type the same color again and again. The dark theme changes those colors.

“I use Grid and Flexbox to line things up. I also use screen-size rules so the page can fit a phone. The colors, spacing, and layout help keep the website clear.

“CSS has a set of priority rules called the cascade. If two styles affect the same thing, the browser uses those rules to decide which one to show. I’ll only claim style examples that are really in my code.”

## 5. How the buttons and form work — 3:45–5:00

**Show:** Click the theme button, open a project, and test the form with empty fields.

**Say:**

“JavaScript makes the page respond when someone uses it. My projects are saved as a list of items. Each item has a name, picture, and description. The `.map()` function helps make a card for every project in the list.

“The contact form checks that the name, email, and message are filled in. It also checks that the email looks right. If something is missing, the page shows an error. If everything looks okay, it shows a thank-you message.

“The form is only a demo. It does not send or save a real message. In my code, I use `const` for values I do not need to reassign. React state keeps track of things on the page that can change.”

## 6. How React updates the page — 5:00–6:15

**Show:** `ProjectCard`, `Projects`, `Header`, and examples of `useState`.

**Say:**

“React helps me build a page from smaller pieces called components. `ProjectCard` is one piece I reuse for each project.

“A component can receive information from another component. React calls this information props. For example, each project card gets the project name and picture. The card uses that information but does not change it.

“I use `useState` to remember things that change, like which project is open, whether the menu is open, and which theme is selected. When that information changes, React updates the page for me. I say what the page should look like, and React takes care of updating it. This is called a declarative style.

“React also has a virtual DOM. In simple terms, it helps React figure out what part of the page needs to change. Information usually moves from a parent component to its child through props.”

## 7. Testing the website — 6:15–7:15

**Show:** Test the links, menu, project details, theme button, form, pictures, and phone-size layout.

**Say:**

“Now I’m testing the website. I’ll click each menu link, open and close a project, change the theme, and try the form with missing information. I’ll also check that the pictures load and that the page fits a small screen.

“One real thing I checked or fixed was [say what actually happened]. I checked it by [explain what you did]. I also looked for broken links and browser errors.”

**If you did not find a problem:** Replace those lines with something you really tested and what you saw. Do not make up a problem.

## 8. Show the finished website — 7:15–8:45

**Show:** Move through the page and use its working buttons and form.

**Say:**

“Here is the finished website. Home introduces me. About shows my skills and education. In Projects, I can open a card to read more. In Contact, the form checks what I type and shows a message.

“The menu links move to each section. The theme button changes the colors, and the layout adjusts for a phone. The contact form does not send a real message. This project also does not connect to a database.”

## 9. What I learned — 8:45–10:00

**Show:** Your face again.

**Say:**

“I learned how the main parts of a website work together. HTML gives the page its structure. CSS controls how it looks. JavaScript adds actions, and React helps organize the page into reusable parts.

“The hardest part for me was [your real challenge]. I worked on it by [what you really did]. Next, I would like to improve [your real idea].

“React is one tool for building websites. Angular and Vue are other tools, but I did not use them in this project. MERN is a group of tools: MongoDB, Express, React, and Node.js. My project uses React for the front end only; it is not a full MERN project.

“Thanks for watching my website walkthrough.”

## Quick checklist

- [ ] Show your face at the start and at the end.
- [ ] Show your real code and website on screen.
- [ ] Explain who the website is for and what visitors can do.
- [ ] Show the page structure, pictures, links, and lists.
- [ ] Show the CSS, colors, layout, theme, and phone-size view.
- [ ] Show the project cards and test the contact form.
- [ ] Explain components, props, and `useState` in simple words.
- [ ] Test the website on a wide and narrow screen.
- [ ] Be honest about what the form does and does not do.
- [ ] Check the “Before recording” notes above.
