# NordBid

---

![HTML](https://img.shields.io/badge/HTML-orange)
![CSS](https://img.shields.io/badge/CSS-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-yellow)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-blueviolet)
![Vite](https://img.shields.io/badge/Vite-646CFF)

---

NordBid is an auction site where you can register, log in and create your own listings. New users automatically receive 1000 credits to start bidding on other users' listings. You can also browse other sellers' listings on their profiles.

Welcome to the world of easily acquiring products in a bidding war and making your own listings. At NordBid we want our sellers and buyers to easily roam around and find the things they want, and also be able to quickly put out listings of their own.

- **Live site:** https://liz-nor.github.io/SemesterProject2/
- **Repository:** https://github.com/Liz-nor/SemesterProject2

## Screenshot

![Front page of NordBid](public/images/screenshot.png)

## Features

- Register a new user
- Log in to your account
- View all listings made by you and other users
- View a single listing
- Create your own listing
- Edit your own listing
- Delete your own listing
- View other users' listings collectively
- Search listing titles, descriptions and tags
- View your own profile and other users' profiles
- See your previous bids and wins

Registration uses a `@stud.noroff.no` email address.

## Tech Stack

| Tool                                                   | Used for                                                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| HTML                                                   | Structure of the page. Most of the markup is created by the JavaScript components            |
| CSS                                                    | Custom styling on top of Bootstrap, such as colours, fonts and layout tweaks                 |
| JavaScript                                             | All the logic: rendering pages, handling forms, search, bidding and talking to the API       |
| [Bootstrap](https://getbootstrap.com/)                 | Responsive grid, navbar, cards, forms, buttons and modals                                    |
| [Bootstrap Icons](https://icons.getbootstrap.com/)     | Icons used throughout the site, for example in the navbar and footer                         |
| [Vite](https://vite.dev/)                              | Development server with hot reload, and bundling the project for production                  |
| [Noroff API v2](https://docs.noroff.dev/)              | Backend for users, profiles, listings, bids and credits                                      |
| [gh-pages](https://www.npmjs.com/package/gh-pages)     | Publishing the built site to GitHub Pages                                                    |

## 📦 Getting started

You need [Node.js](https://nodejs.org/) installed (npm is included with it).

Follow these steps to get a copy of the project running locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Liz-nor/SemesterProject2.git
   ```

2. Go into the project folder:

   ```bash
   cd SemesterProject2
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:5173/SemesterProject2/ in your browser.

### Other scripts

| Command           | Description                                                     |
| ----------------- | --------------------------------------------------------------- |
| `npm run build`   | Builds the project into `dist/`                                 |
| `npm run preview` | Previews the production build locally                           |
| `npm run deploy`  | Deploys `dist/` to GitHub Pages (run `npm run build` first)     |

---

## Style Guide

The style guide is in [src/styles/layout/styleguide.md](src/styles/layout/styleguide.md).

## License

MIT License

---

## Contact

Lise Ervik – [LinkedIn](https://www.linkedin.com/in/lise-ervik-9b688b237/) – [Portfolio](https://liz-nor.github.io/Portfolio1/)

## Acknowledgements

I want to thank my teachers and especially my peers for their support and advice.
