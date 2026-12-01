# Website Concept

A standalone responsive website. It uses original page copy and a distinct layout rather than copying the source site's artwork, logos, or testimonials.

## Files

- `index.html` contains the page structure and content.
- `styles.css` contains the visual design and responsive layouts.
- `script.js` handles the mobile menu, reveal effects, and current year.

## Preview

Open `index.html` in a browser. No build step or package installation is required. The photography and Google Fonts load from the internet.

## Customize

Update the text and links in `index.html`, including the scheduling URL and phone number. Replace the Unsplash image URLs with approved photos before publishing. The 4P diagram is built from HTML and CSS and can be adjusted in `styles.css`.

The contact form submits through FormSubmit to `hezekialmarete@gmail.com`. Confirm the verification email from FormSubmit before expecting messages to be delivered.

The proof-strip organization logos are stored in `assets/logos/`.

Gallery photos are listed in `script.js` in the `galleryImages` array. When adding a photo, add an entry with its `src`, descriptive `alt` text, and concise `caption`; the slider uses the caption for the visible label and accessible slide controls.
