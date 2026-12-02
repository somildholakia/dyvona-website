# Portfolio release verification

The industry demos are independent, fictional examples of Dyvona’s work. They use demo fixtures and browser-local state where appropriate. They do not take real reservations, healthcare information, payments, or orders.

## Industry demo checkpoints

| Demo | Source checkpoint | Workflow verified |
| --- | --- | --- |
| Northline | [Corporate](https://github.com/somildholakia/corporate-demo/blob/6ae1221ee03a1982f52c66d84fc0d982a9d2318b/docs/verification.md) | Sector case search, engagement comparison, scoped deliverables, local draft, import, print and copy |
| Haven & Key | [Real estate](https://github.com/somildholakia/Real-estate-/blob/536120ca44143c715ac537733867335d8d0df744/QA.md) | Compare homes, estimate payments, save searches, plan viewings, responsive search and sharing |
| Saffron & Ember | [Restaurant](https://github.com/somildholakia/restaurant/commit/bca98739de0d67290da64614637fc5e21e414082) | Menu search and filters, shortlist, set menu, reservation review and calendar export |
| Meridian Health Studio | [Healthcare](https://github.com/somildholakia/Healthcare/blob/c1cfa16f044a49e6c1c83a8993fcb58118f0be6d/docs/visit-desk.md) | Service guides, clinician comparison, visit routing, sample slot selection and calendar download |
| Relay CRM | [CRM](https://github.com/somildholakia/CRM-software/commit/7bb059b92ee95aa509a8d2975dfb27adf166aed3) | Saved views, priorities and notes, bulk stage changes, company records, tasks and forecast |
| Fieldnote Academy | [Education](https://github.com/somildholakia/Education-LMS/commit/691288d5e200a851e10707f74d34fd5075f4de8a) | Exact-lesson resume, notes, pinned lessons, study plan, weekly goal, reading mode and completion record |
| FORMA Living | [Ecommerce](https://github.com/somildholakia/ecommerce-site/commit/8edd79e38a1f12a08f9f153107481fe663602fd4) | Comparison, stock limits, saved bag, pickup and delivery, order history and receipt download |
| Night/Shift | [Event booking](https://github.com/somildholakia/event-booking/blob/0fb9d5926bc1a20dab0dec68bfb79697b5f7faa5/docs/verification.md) | Filters, shortlist, ticket tiers, editable mock checkout, sample ticket export and mobile |

The initial industry builds were refined for design, workflows, accessibility/mobile, reliability/performance, and release verification. The expanded demos and Night/Shift each have ten feature additions and ten evidence-backed refinement or verification passes documented in source. Project checkpoints and the individual repositories document the implementation. Public links are maintained in the portfolio catalog.

Northline’s latest [editorial redesign](https://github.com/somildholakia/corporate-demo/commit/5a6342127846ab46c1b1c6ed0662d469b9c1bc77) adds plan comparison and milestone briefs and is verified at 320px and 390px touch widths.

## Existing studio projects

- [CodeMeet](https://github.com/somildholakia/CodeMeet/commit/a3122021c07e0e7a133e0097a0d8738ef1d0db54): earlier invite preservation and no-device room-join fixes; excluded from the ten-feature expansion. Public invite navigation was checked; real-device multi-user A/V was not verified.
- [WanderSite](https://github.com/somildholakia/Mini-airbnb/commit/80225ddb6cb797079038347b7c25d8e5c81b91d5): earlier catalogue UX and URL filtering fixes; excluded from the ten-feature expansion. Live search, sorting, filtering and pagination checked.

- [Mahnwa Flow](https://github.com/somildholakia/mahnwa-flow/commit/f3db1485c371842159a79411f3dd8117aca31ee2): the scene-tool expansion was tested in desktop and mobile Chromium using synthetic artwork. No production stories were edited for verification.

## Dyvona landing page

- `npm test` checks the required portfolio categories, distinct live-link configuration, and the presence and size of JPG screenshots.
- `npm run build` builds the production landing page.
- Public Chromium desktop/mobile verification checked the portfolio filters, card counts, actual demo image decoding, email link, mobile navigation, and lack of horizontal overflow at 390px. The pricing matrix has nine starting estimates across seven currency displays, with a dated ECB reference for non-INR values.
- Portfolio images are real app renders. Studio product cards are not testimonials or customer case studies.
