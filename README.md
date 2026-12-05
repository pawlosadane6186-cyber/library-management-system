# Library Management System — Website

**Course:** Internet and Web Programming I  
**Group mini-project | 30% of course grade**

## Project Overview
A three-page Library Management System website built with HTML, CSS, and JavaScript.

## Pages
| File | Description |
|---|---|
| `index.html` | Home — hero, about cards, announcements, animated stats |
| `courses.html` | Courses — live search + year filter |
| `contact.html` | Contact — validated contact form |

## JavaScript Features
1. **Mobile menu toggle** (`js/main.js`) — hamburger button shows/hides nav on small screens  
2. **Animated stat counters** (`js/main.js`) — counts up when the stats section scrolls into view  
3. **Live course search + filter** (`js/courses.js`) — real-time text search and year filter buttons  
4. **Contact form validation** (`js/contact.js`) — inline error messages, success state on valid submit  

## How to Run
Open `index.html` in any browser. No server or build step needed.

## File Structure
```
dept-website/
├── index.html
├── courses.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── courses.js
│   └── contact.js
└── README.md
```

## Technologies Used
- **HTML5** — semantic elements, accessibility (alt text, labels, aria attributes)
- **CSS3** — external stylesheet, flexbox, CSS grid, custom properties, responsive breakpoints
- **JavaScript (ES6)** — DOM manipulation, events, IntersectionObserver

## GitHub Workflow
1. One member creates the repo and adds all as collaborators
2. Each member creates their own branch: `git checkout -b feature/your-name`
3. Commit regularly with meaningful messages: `git commit -m "Add contact form validation"`
4. Push and open a pull request to `main`
5. Review, resolve conflicts, merge
