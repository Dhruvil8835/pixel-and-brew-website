# Pixel & Brew — Games Café Website

## 1. Project Overview

Pixel & Brew is an independent games café that brings people together through board games, card games and retro video games. This website has been developed as part of the Web Technologies coursework for the 2026/27 academic year.

The website provides visitors with information about the café, its available games, visiting arrangements and private-hire services. It aims to offer a responsive, accessible and user-friendly browsing experience.

## 2. Website Pages

The website contains four main pages:

- **Home (`index.html`):** Introduces Pixel & Brew and highlights the café's services and atmosphere.
- **Game Library (`games.html`):** Displays games retrieved dynamically from the official scenario API. Visitors can search and filter games by category, vibe and availability.
- **Visit Us (`visit.html`):** Provides information to help visitors plan their visit.
- **Private Hire (`private-hire.html`):** Presents private-event information and an enquiry form.

## 3. Technologies Used

- **HTML5:** Provides the semantic structure and content of the website.
- **CSS3:** Controls the visual design, layout and responsive styling.
- **JavaScript:** Provides interactive features, form validation, search and filtering functionality.
- **Fetch API:** Retrieves game information dynamically from the supplied JSON API.

## 4. API Integration

The Game Library retrieves its data from the official Pixel & Brew coursework API:

https://ulaw-computing.github.io/home/module_resources/web-technologies/pixelbrew/api.json

The website uses JavaScript's Fetch API to retrieve and display game information, including titles, categories, descriptions, player limits, duration and availability.

Loading, error and empty-result messages are included to improve the user experience.

## 5. Main Features

- Responsive layout for desktop and mobile devices.
- Shared navigation across the website pages.
- Mobile navigation menu.
- Dynamically generated game cards.
- Game search functionality.
- Category, vibe and availability filters.
- Reset filters functionality.
- Private-hire enquiry form with client-side validation.
- Semantic HTML and accessibility-focused features.

## 6. Project Structure

```text
pixel-and-brew-website/
│
├── index.html
├── games.html
├── visit.html
├── private-hire.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── games.js
│   └── private-hire.js
│
└── assets/
    └── images and other visual assets
```

## 7. Running the Website Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Run the website using a local development server, such as the Live Server extension.
4. Open the local website address provided by the server in your browser.
5. Navigate between the four pages using the website navigation.

A local development server is recommended because the Game Library retrieves data from an external API.

## 8. Testing

Initial manual testing has been carried out to check:

- Navigation between the website pages.
- Mobile menu functionality.
- Responsive layouts.
- Game search and filtering.
- Reset functionality.
- Form validation.
- Keyboard navigation and visible focus indicators.
- Dynamic API data retrieval.

## 9. Deployment

The website is intended to be published using GitHub Pages.

**Live website:** https://dhruvil8835.github.io/pixel-and-brew-website/

## 10. Project Purpose

This project demonstrates the application of front-end web development concepts, including semantic HTML, responsive CSS, JavaScript interactivity, API integration, accessibility and version control.

Developed for the Web Technologies coursework, 2026/27.
