# Portfolio release verification

The industry demos are independent, fictional examples of Dyvona’s work. They use demo fixtures and browser-local state where appropriate. They do not take real reservations, healthcare information, payments, or orders.

## Industry demo checkpoints

| Demo | Source checkpoint | Workflow verified |
| --- | --- | --- |
| Northline | [Corporate](https://github.com/somildholakia/corporate-demo/blob/4773a38e03ebfc663b75970e289ac0216e05cfe3/docs/verification.md) | Service and case-study navigation, brief preview and matching download, keyboard and mobile |
| Haven & Key | [Real estate](https://github.com/somildholakia/Real-estate-/blob/31615b5eab837dfd18fe1af57a6b5b7fc9619db0/QA.md) | URL filters and sorting, persisted shortlist, enquiry validation, mobile and deep links |
| Saffron & Ember | [Restaurant](https://github.com/somildholakia/restaurant/commit/b557e2a1c627fa41f421483f46f383987683fabf) | Menu, demo reservation, dates and hours, form controls and mobile |
| Meridian Health Studio | [Healthcare](https://github.com/somildholakia/Healthcare/commit/df0bb7940e1ef558b13fa96e2ec3fa0c04a22942) | Clinician filters, appointment preview and edit, 320px layout and no clinic-data submission |
| Relay CRM | [CRM](https://github.com/somildholakia/CRM-software/commit/e9bccf6d0ea88ac9c3a5f66abcc7fcc2683ca7ef) | Board and list modes, sorting and filtering, CRUD, activity and persisted state |
| Fieldnote Academy | [Education](https://github.com/somildholakia/Education-LMS/commit/3427f56468e6e2f83bfdccbbc5846fe442b3b90f) | Course discovery, enrollment, quizzes, achievements and persisted progress |
| FORMA Living | [Ecommerce](https://github.com/somildholakia/ecommerce-site/commit/d922a44248095e6ff44af71819e7d9385b6c7a38) | Catalog, sorting, cart updates, shipping, no-data checkout, and responsive keyboard interaction |

Each demo went through design, workflow, accessibility/mobile, reliability/performance, and release walkthrough passes. Project checkpoints and the individual repositories document the implementation. Public links are maintained in the portfolio catalog.

## Dyvona landing page

- `npm test` checks the required portfolio categories, distinct live-link configuration, and the presence and size of JPG screenshots.
- `npm run build` builds the production landing page.
- Public Chromium desktop/mobile verification checked the portfolio filters, card counts, actual demo image decoding, email link, mobile navigation, and lack of horizontal overflow at 390px.
- Portfolio images are real app renders. Studio product cards are not testimonials or customer case studies.
