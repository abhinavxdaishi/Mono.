# MONO. — Minimalist Monochromatic Blogging Platform

MONO. is a premium, 5-page static digital magazine. Stripped of distracting colors, the workspace employs a strict monochrome (**Noir & Blanc**) palette, fine editorial borders, high-contrast serif typography, and clean grids inspired by modern art and architectural digests.

---

## 📂 Project Structure

```
D:\public\
├── index.html          # Landing home page
├── blogs.html          # Full article archive catalog
├── post.html           # Full-screen article reader page
├── about.html          # About and newsletter directory
├── contact.html        # Contact details & message board
├── style.css           # Global responsive editorial styles
├── script.js           # Router, state management & local storage sync
├── featured_cover.jpg  # Brutalist concrete curves cover (Architecture)
├── art_cover.jpg       # Abstract organic curves cover (Design)
└── desk_cover.jpg      # Minimalist desk still life cover (Philosophy)
```

---

## ✨ Features

1.  **Noir & Blanc Color Scheme**: Toggle between crisp white (**Blanc**) and pitch black (**Noir**). Your preference is saved globally via `localStorage`.
2.  **Multi-Page Navigation**: Includes a consistent, responsive navigation menu across all 5 directories, with Font Awesome icons (Email, Twitter/X, GitHub, LinkedIn) pinned to the footers.
3.  **Local Storage Persistence**:
    *   **Likes**: Increment and toggle likes on articles.
    *   **Discussions**: Write and post comments on specific articles; they compile and render instantly.
    *   **Inquiries**: Contact forms validate and store message structures locally for review.
4.  **Flexible Rendering Engine**:
    *   The home page displays the latest article in a featured slot, limiting the recent releases grid to the next 2 entries.
    *   The blogs page opens up the full catalog with search matching and tag-based filters.
5.  **Generative Covers**: If no JPG cover is assigned to a post, the JavaScript generates a procedural monochrome vector SVG pattern on the fly.
6.  **Progress Tracking**: Reads viewport scrolling inside `post.html` to update a sleek progress bar above the header.
7.  **Responsive Layouts**: Re-aligns column widths, scales typography down, and compiles navigation options into a hamburger drawer on screens under 768px, with specific refinements for displays under 400px.

---

## 📝 Adding New Articles

To add or edit blog posts, open [script.js](script.js) and modify the `DEFAULT_POSTS` array at the top of the file:

```javascript
const DEFAULT_POSTS = [
    {
        id: "your-unique-id",
        title: "Your Article Title",
        category: "Architecture | Design | Philosophy | Minimalism",
        author: "Your Name",
        date: "Month DD, YYYY",
        readTime: 5, // in minutes
        excerpt: "A brief summary of your article displayed in feeds.",
        content: "First paragraph.\n\nSecond paragraph.\n\n> This is a blockquote.",
        image: "featured | art | desk | pattern", // Use 'pattern' for procedural SVG cover
        liked: false,
        likes: 0,
        comments: []
    },
    // ...other posts
];
```

Clear your browser's local storage or call `localStorage.removeItem('mono-posts')` in the developer console to force the page to re-seed the catalog.

---

## 🚀 Quick Start

1.  Clone or place this repository on your local computer.
2.  Double-click [index.html](index.html) to open the homepage in any web browser.
3.  Start reading, changing themes, commenting, or sending messages! No server configurations or building scripts are required.
