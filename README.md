# FITNESS gym website

## Requirements and dependencies
Node.js 20 or newer. React, Vite, Tailwind CSS 3, Framer Motion and Lucide React (versions in package.json).

## Commands
    npm install       # install
    npm run dev       # run locally at http://localhost:5173
    npm run build     # production build into dist/
    npm run preview   # check the production build

Upload the contents of dist/ to any static host.

## Folder structure
    fitness-gym/
      index.html            title, description, fonts
      package.json
      vite.config.js  tailwind.config.js  postcss.config.js
      src/
        main.jsx  App.jsx  index.css
        data.js             prices, programs, contact details
        components/
          Navbar Hero About Programs WhyUs Membership
          CallToAction Contact Footer ui (.jsx)

## Before going live
- Replace the sample prices, phone, email, location, WhatsApp number and social links in src/data.js.
- Photos load from Unsplash. Check each one, or put your own in public/ and use paths such as /hero.jpg.
- The contact form opens the visitor's email app. For direct delivery, connect a form service or backend.
