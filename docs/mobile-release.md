# Phone usability and workflow release

This release leaves CodeMeet’s application code and deployment unchanged. It keeps CodeMeet first in the Dyvona portfolio.

## QA scope

- Check at small phone and regular phone widths with touch enabled, as well as on desktop.
- Exercise the newly added features and relevant existing flows.
- Check no horizontal overflow at the tested widths. Inspect first-view text, links, control visibility, focus and dialog dismissal.
- Verify the public host is reachable without logging into the deployment provider.
- Preserve demo boundaries: no live checkout or bookings, real account records, or unintended production data writes.

The portfolio itself adds project/industry search, an accessible no-results reset, keyboard dismissal of mobile navigation, larger project tap targets, and more readable phone typography. The CodeMeet position, pricing and currency selection are preserved.

## App checkpoints

| Project | Source and changes | Phone verification |
| --- | --- | --- |
| Northline | [Editorial redesign and planner features](https://github.com/somildholakia/corporate-demo/commit/5a6342127846ab46c1b1c6ed0662d469b9c1bc77) | 320/390 touch, case-to-brief flow, focus and larger targets |
| Haven & Key | [Shortlist notes, shareable comparisons, calendar export](https://github.com/somildholakia/Real-estate-/commit/f7d0e9bd4e1d9bb592301f06d003de7d24c412d0) | Live 320/390 touch, accessible filters and full-height sheets |
| Saffron & Ember | [Table planner, dish links and local service clock](https://github.com/somildholakia/restaurant/commit/1c5ad917d9e9002e9c8831ab6204ef53586ed4a2) | Live 320/390 touch, first-screen links and modal ergonomics |
| Meridian Health Studio | [Weekly schedule and page-only visit pass](https://github.com/somildholakia/Healthcare/commit/a04b7b2fafc5c754379eb496384f2aa8f09a9ce9) | Live 320/390 touch including booked-place review and navigation |
| Fieldnote Academy | [Content search, exercises and study-guide export](https://github.com/somildholakia/Education-LMS/commit/d76ed57796a5233eb7ca932eeb9993f471663011) | Live 320/390 touch and thumb navigation |
| Relay CRM | [Stage-aware deal creation, duplication and filtered CSV](https://github.com/somildholakia/CRM-software/commit/8afd05e5f6f0aae1dc7aa80218a2d168f2d78001) | 320/390 touch and all four stage switches visible without horizontal swiping |
| Night/Shift | [Step-free event discovery, calendar export and checkout drafts](https://github.com/somildholakia/event-booking/commit/edc82dd37291f13658525b1c7b89c29d03e53418) | 320/390 touch, browse/wallet dock and accessible ticket dialogs |
| FORMA Living | [Product links, room bundles and stock-safe sample reordering](https://github.com/somildholakia/ecommerce-site/commit/5d5724ac742aeef818a2b6ec1df19545a3462235) | 320/390 touch, compact first screen, thumb navigation and cart focus |
| WanderSite | [Curated/host filters, pinned searches and share links](https://github.com/somildholakia/Mini-airbnb/commit/41661820922e71075dbf81394369a1e0fb2518ce) | 320/390 touch, shorter filters and visible first-screen search |
| Mahnwa Flow | [Unfinished-page queue, reusable colours and quick layer actions](https://github.com/somildholakia/mahnwa-flow/commit/ed502005e0ca7ac00d1fe4eb56c8f774caed3f2f) | Synthetic 320/390 touch editor: separate scene/preview views, opted-in canvas gestures and visible save |

The [personal portfolio](https://portfolio.dyvona.in/) was also checked on desktop and at both phone widths. Its Weather App card and portfolio preview were removed; the Weather App repository was not changed.
