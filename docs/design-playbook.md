---
name: dyvona-design
description: Apply the Dyvona demo design language without cloning a reference, and verify inline 3D, accessibility, phone layouts and release behavior.
---

# Dyvona design playbook

CodeMeet and Mahnwa Flow are the references, not targets for modification. Learn from the former's bold, compact sans hierarchy and calm product preview, and the latter's use of a purposeful visual and concise, approachable UI. Read the actual typography from source, not a screenshot alone. Don't copy a reference logo, illustration, page copy, or layout verbatim.

## Build one design per product

1. Start from a real visitor task. Sketch the first mobile viewport, then the desktop composition. Identify one main action and one visual that make sense for the subject.
2. Use semantic color tokens per project: canvas, surface, ink, muted ink, border, brand and on-brand. Accent color is a choice, not a component library. Check text and controls against the actual background.
3. Use a tight responsive display scale, an approachable reading measure, sentence-case labels and restrained decoration. Let real project content, product UI or a photograph carry the personality. Keep working defaults, data and routes.
4. Place the existing interactive 3D scene in the opening product visual on the four 3D projects. Do not substitute a modal trigger, marketing tile or still image for the model. Keep explicit touch/keyboard controls, a text or diagram fallback, and the legacy deep links. No idle animation; respond to motion preferences without making the controls unusable.
5. Use a compositional gap rhythm, not identical cards for every section. Maintain the useful reading order when columns stack; use a real focus outline and make key touch controls at least 44 CSS px as the project design target. Provide direct search, filters or next-step access above the fold where it fits the task.
6. Test at desktop and 320/390px with touch, keyboard and reduced motion. Test the application flow the owner uses, not just HTTP success: opening-screen model control, old routes and modals, safe fallbacks, and real public entry. Capture and compare actual initial browser renders. No unnecessary new runtime library or remote font dependency.

## Twelve references combined for this project

| Reference | Concrete rule applied |
| --- | --- |
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/foundations) | Reflow for the available screen, keep controls readable and use purposeful motion. |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Design from the subject and concentrate visual emphasis in one place. The official documentation-only skill was imported locally from its pinned revision. |
| [Google Material 3](https://developer.android.com/develop/ui/compose/designsystems/material3) | Give color and type semantic roles rather than applying literals to each component. |
| [Microsoft Fluent 2](https://fluent2.microsoft.design/typography/) | Separate display, body and supporting text into a repeatable type ramp. |
| [IBM Carbon 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) | Treat spacing and alignment as an adaptive layout system. |
| [Adobe Spectrum typography](https://spectrum.adobe.com/page/typography/) | Match text treatments to their information role; avoid arbitrary sizes and weights. |
| [Shopify Polaris](https://shopify.dev/docs/api/app-home/latest/web-components) | Keep actions, fields and their outcomes predictable, especially in shopping flows. |
| [Atlassian typography](https://atlassian.design/foundations/typography) | Express type roles through consistent, reusable tokens. |
| [GOV.UK type scale](https://design-system.service.gov.uk/styles/type-scale/) | Preserve comfortable body type and a clear hierarchy at small sizes and zoom. |
| [US Web Design System principles](https://designsystem.digital.gov/design-principles/) | Put user tasks and inclusive, consistent behaviors ahead of decorative effects. |
| [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Verify focus, contrast, alternatives to pointer-only interaction and motion options. |
| [Nielsen Norman Group heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) | Make the current state visible, preserve user control and make error recovery explicit. |

No third-party styles, binaries, or branding are required by this combined playbook. The instructions are an original synthesis adapted to the Dyvona project.
