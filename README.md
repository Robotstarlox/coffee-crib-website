# Coffee Crib Website

A multi-page website for Coffee Crib Cafe & Kitchen, an existing cafe in Iloilo City. The site gives customers an easy way to learn about the cafe, browse its food and drinks, find its Jaro location, and reach its online ordering and contact channels.

## Business profile

- **Business:** Coffee Crib Cafe & Kitchen
- **Category:** Cafe and casual dining
- **Featured location:** Brgy. Our Lady of Fatima, Commission Civil Street, Jaro, Iloilo City
- **Hours shown on the site:** Daily, 9:00 AM–9:00 PM
- **Offerings:** Coffee, specialty drinks, pasta, sandwiches, rice meals, and snacks
- **Intended audience:** People in Iloilo City looking for a cafe, menu information, directions, or online ordering.

## Project objectives

- Present Coffee Crib's identity, story, menu, and location in one accessible place.
- Make it straightforward to browse offerings and contact or visit the cafe.
- Provide clear links to directions, social media, GrabFood, and foodpanda.
- Deliver a responsive experience on desktop, tablet, and mobile.

## Pages

- **Home** (`index.html`) — introduction, featured drinks, location, FAQs, and ordering links.
- **Menu** (`html/menu.html`) — categorized coffee, drinks, pasta and sandwiches, rice meals, and snacks.
- **About** (`html/about.html`) — the cafe's story presented with an animated coffee-spill feature.
- **Contact** (`html/contact.html`) — contact details, operating hours, social links, and a contact form interface.

## Design and user experience

The visual style uses the cafe's warm cream, brown, and yellow palette, its logo, cafe photography, and the DM Sans, Fraunces, and Playfair Display typefaces. Layouts adapt for smaller screens and use semantic page sections, labeled navigation and form fields, visible keyboard focus, and reduced-motion support for animations.

## Interactive features

- Responsive navigation toggle for small screens.
- Menu category filtering with animated item entrances and card hover feedback.
- Expandable FAQs on the home page.
- Online-order popover on the home page.
- Replay control and responsive coffee-spill animation on the About page.

The contact form currently has required fields and browser-native input validation, but is not connected to a server or email service. It does not send or store submissions. Customers can use the listed email, phone, social, or delivery links instead.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts

The site is built as a static website without a front-end framework, CSS framework, JavaScript UI library, database, or build step.

## Run locally

1. Place the project folder in a local web server's document root (for example, `C:\xampp\htdocs\lap-website`).
2. Start Apache in XAMPP.
3. Visit `http://localhost/lap-website/`.

Serving the site locally is recommended so that relative asset and page links resolve as they do on a hosted site.

## Deploy to Vercel

The project is static and can be deployed by importing its GitHub repository into Vercel. No build command is required; use the repository root as the project/output directory. After deployment, open the public URL and check every page, image, internal link, external link, responsive layout, and interactive feature.

- **Live website URL:** Add the public Vercel URL after deployment.
- **GitHub repository:** Add the repository URL for submission.

## Project structure

```text
lap-website/
├── assets/           # Logo, cafe photography, icons, and menu images
├── html/             # About, contact, and menu pages
├── jscript/          # Shared interactions and About-page animation
├── style/            # Shared and page-specific stylesheets
├── index.html        # Home page
└── README.md
```

## References and acknowledgments

- Google Fonts: DM Sans, Fraunces, and Playfair Display.
- Cafe logo, photography, menu images, and business details are included in the project assets and page content. Confirm usage permission and credit third-party resources where applicable before public submission.
- Add any required references or AI-assistance disclosure for the final course submission.

## Members

- Garbanzos, Chesler F.
- Encanto, Arelle V.
- Parrenas, Gianna P.
- Segocio, John Vincent U.
- Sevillano, Maxs Ephraim O.