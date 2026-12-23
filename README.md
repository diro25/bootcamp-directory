# Bootcamp Directory

A responsive React app that shows bootcamp students as cards and lets you search them live by name or course. Built with reusable components, props, and the `useState` hook.

## Preview

**Desktop (1280px)**

![Bootcamp Directory desktop view](screenshots/bootcamp-directory.vercel.app_.png)

**Mobile (375px)**

![Bootcamp Directory mobile view](screenshots/bootcamp-directory.vercel.app_(Samsung Galaxy A55).png)

## Live Demo

[https://bootcamp-directory.vercel.app/](https://bootcamp-directory.vercel.app/)
## Features

- Student cards with an avatar, name, email, course, and student ID
- Live search: the list filters as you type, by name or course
- A result counter (for example "2 of 6 students shown")
- A friendly message when no student matches the search
- Responsive grid: 1 column on phones, more columns on larger screens
- Hover effects and clear focus styles for keyboard users

## Built With

- React (components, props, `useState`)
- Vite
- JavaScript (`map`, `filter`)
- CSS3 (Grid, Flexbox, variables)

## Project Structure

```
bootcamp-directory/
├── index.html
├── package.json
├── public/
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── students.js
    └── components/
        ├── Header.jsx
        ├── SearchBar.jsx
        ├── StudentList.jsx
        └── StudentCard.jsx
```

## Getting Started

```bash
git clone https://github.com/diro25/bootcamp-directory.git
cd bootcamp-directory
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

## What I Learned

- How to split a page into reusable components
- How to pass data from a parent to a child with props
- How to keep data in state with `useState`, and how a state change re-renders the page
- How to lift state up so the search bar and the list share one search value
- How to render a list with `map` and why every item needs a unique `key`
- How to build a responsive layout with CSS Grid and `auto-fill`
- How to deploy a Vite app so it has a live link

## Future Improvements

- Add a form to add a new student (using `setStudents`)
- Add a filter by course
- Use real profile images
- Save the students in `localStorage`
- Load the students from an API

## Author

**Diriba**

- GitHub: [@diro25](https://github.com/diro25)


## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).