# Existing Architecture

This document providing context about the current project structure and the role of each component for future agents.

## Project Overview
This project is a personal CV/Portfolio website hosted via GitHub Pages. It is a static website built with HTML, CSS (SCSS), and JavaScript, leveraging the Bootstrap framework for its responsive layout.

## Directory Structure

| Directory | Role |
| :--- | :--- |
| `css/` | Contains compiled CSS files, specifically `resume.css`. |
| `js/` | Contains custom JavaScript logic, specifically `resume.js`. |
| `scss/` | Source SCSS files used for styling. These are compiled into `css/`. |
| `vendor/` | External libraries and dependencies (e.g., Bootstrap, Font Awesome, jQuery). |
| `img/` | Image assets, including profile pictures and icons. |
| `files/` | Static documents like the PDF version of the CV. |

## Key Files

### Root
- **`index.html`**: The main entry point. It contains the structure of the entire website, including sections for Experience, Publications, and Projects.
- **`instructions.md`**: Used for storing specific instructions or notes for the project.
- **`README.md`**: Basic project information and setup instructions.

### Styles (`css/` & `scss/`)
- **`css/resume.css`**: The main stylesheet used by `index.html`.
- **`scss/resume.scss`**: The source SCSS file defining the look and feel.

### Logic (`js/`)
- **`js/resume.js`**: Handles interactive elements like smooth scrolling and navigation bar behavior.

## Technologies Used
- **Frontend Framework**: [Bootstrap](https://getbootstrap.com/)
- **Styling**: [SASS/SCSS](https://sass-lang.com/)
- **Interactivity**: [jQuery](https://jquery.com/)
- **Fonts/Icons**: [Google Fonts](https://fonts.google.com/), [Font Awesome](https://fontawesome.com/), [Devicons](https://vorillaz.github.io/devicons/)

## Deployment
The website is intended to be hosted as a GitHub Pages site (e.g., `robertanto.github.io`).
