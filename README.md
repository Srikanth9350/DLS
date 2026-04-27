# DLS Accordion

Small component-library foundation built around a reusable React Accordion.

This repo is intentionally focused on the take-home brief: rebuild the component from the recovered tests, document the setup choices, and provide a rendered demo so the behavior can be reviewed without reading the tests first.

## What Is Included

- TypeScript React component source.
- React Testing Library and Vitest tests.
- Vite demo page for manual review.
- Storybook stories for component variants.
- ESLint and Prettier for local consistency.
- GitHub Actions CI for the main quality checks.
- Optional local Git hooks for pre-commit and pre-push checks.

## Quick Start

```bash
npm install
npm run dev
```

The demo runs from `demo/`. It shows the Accordion in a page context with preview, playground, tokens, and accessibility sections.

Storybook is also available:

```bash
npm run storybook
```

## Scripts

| Command                   | Purpose                                                          |
| ------------------------- | ---------------------------------------------------------------- |
| `npm run dev`             | Start the Vite demo app.                                         |
| `npm run storybook`       | Start Storybook on port `6007`.                                  |
| `npm test`                | Run the Vitest unit test suite once.                             |
| `npm run test:watch`      | Run Vitest in watch mode.                                        |
| `npm run test:coverage`   | Run tests with coverage output.                                  |
| `npm run typecheck`       | Type-check source, demo, and Storybook files.                    |
| `npm run lint`            | Run ESLint across TypeScript and TSX files.                      |
| `npm run format`          | Format source, demo, Storybook config, JSON, and Markdown.       |
| `npm run format:check`    | Check formatting without writing changes.                        |
| `npm run build`           | Build the distributable library into `dist/`.                    |
| `npm run build-storybook` | Build the Storybook documentation site.                          |
| `npm run verify`          | Run format check, lint, typecheck, tests, and the library build. |
| `npm run verify:push`     | Run `verify` and then build Storybook.                           |
| `npm run setup-hooks`     | Point Git at the included `.githooks` directory.                 |

## Project Layout

```text
src/
  components/Accordion/
    Accordion.tsx          Root component and expanded-state logic
    AccordionItem.tsx      Header button, region wiring, and panel body
    AccordionContext.ts    Internal context for compound items
    Accordion.styles.ts    Component styling and local tokens
    Accordion.test.tsx     Behavior and accessibility tests
    Accordion.stories.tsx  Storybook examples
    types.ts               Public component types
    index.ts               Public barrel export
  test/
    setup.ts               jest-dom setup
    renderWithUser.ts      RTL helper with user-event
demo/                      Vite demo app
.storybook/                Storybook configuration
.github/workflows/         CI checks
.githooks/                 Optional local Git hooks
```

## Component API

```tsx
import { Accordion } from '@dls/accordion';

export function HelpSection() {
  return (
    <Accordion defaultExpandedItems={['shipping']}>
      <Accordion.Item id="shipping" header="Shipping and delivery">
        Standard delivery is 3-5 business days.
      </Accordion.Item>
      <Accordion.Item id="returns" header="Returns policy">
        Returns are accepted within 30 days of purchase.
      </Accordion.Item>
    </Accordion>
  );
}
```

### Props

| Prop                          | Type                         | Default  | Notes                                                        |
| ----------------------------- | ---------------------------- | -------- | ------------------------------------------------------------ |
| `children`                    | `ReactNode`                  | Required | Expected to be one or more `Accordion.Item` children.        |
| `shouldAllowMultipleExpanded` | `boolean`                    | `true`   | When `false`, opening one panel closes the others.           |
| `defaultExpandedItems`        | `string[]`                   | `[]`     | Initial uncontrolled open state.                             |
| `expandedItems`               | `string[]`                   | -        | Controlled open state. Use with `onExpandedItemsChange`.     |
| `onExpandedItemsChange`       | `(ids: string[]) => void`    | -        | Called after the user toggles a panel.                       |
| `headingLevel`                | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3`      | Lets the host page keep a valid heading outline.             |
| `className`                   | `string`                     | -        | Forwarded to the accordion root.                             |
| `style`                       | `CSSProperties`              | -        | Forwarded to the accordion root for narrow layout overrides. |

`Accordion.Item` accepts `id`, `header`, `children`, `disabled`, `className`, and `style`.

## Behavior

The default behavior allows multiple panels to stay open at the same time, matching the recovered tests. Consumers can opt into single-open behavior with `shouldAllowMultipleExpanded={false}`.

The component supports both uncontrolled and controlled usage. Uncontrolled mode is useful for straightforward content sections. Controlled mode is useful when the parent page needs to store state, sync the open panels to a URL, or coordinate the accordion with other UI.

## Accessibility

The implementation is built around native controls first:

- Each header uses a real `<button>`.
- `aria-expanded` reflects open and closed state.
- `aria-controls` points to the matching panel.
- Open panel regions point back to their header through `aria-labelledby`.
- Disabled items use the native `disabled` attribute.
- Collapsed panel bodies are removed from the DOM.
- The chevron is decorative and hidden from assistive technology.

Arrow-key navigation between headers is not included. It is optional for the accordion pattern and would be a good follow-up if the library needed roving focus.

## Testing Strategy

The tests cover the behavior recovered from the prompt and a few practical additions:

- Renders three header buttons.
- Starts with all panels collapsed unless defaults are provided.
- Opens and closes panels through user clicks.
- Supports multiple panels open by default.
- Supports single-open mode.
- Wires button and panel ARIA relationships.
- Forwards `className` and `style` to the root and item wrappers.
- Keeps disabled items from opening.
- Covers controlled state through a small wrapper component.

Tests use `@testing-library/react` and `@testing-library/user-event` so assertions stay close to user behavior instead of implementation details.

## Configuration Choices

**Vite** is used for both the demo app and library build. It keeps the setup small and fast for an assessment-sized project.

**TypeScript** defines the consumer-facing API and catches component misuse while working in the demo and stories.

**Compound components** keep the API flexible. `Accordion.Item` allows text, badges, or custom header content without turning the root component into a large prop object.

**styled-components** keeps the component styling colocated. Tokens are local for now because there is only one component. A shared theme provider would make sense once more components exist.

**Storybook** gives a quick way to review component variants without using the full demo page.

**ESLint and Prettier** handle code quality and formatting separately. ESLint catches TypeScript, React, hooks, and accessibility issues. Prettier keeps formatting decisions out of reviews.

## Git Hooks

Local hooks are opt-in so cloning the repo does not change anyone's Git settings automatically.

Enable them with:

```bash
npm run setup-hooks
```

That sets:

```bash
git config core.hooksPath .githooks
```

The pre-commit hook is aimed at quick local feedback. It checks staged whitespace,
formatting, linting, types, and tests:

```bash
git diff --cached --check
npm run format:check
npm run lint
npm run typecheck
npm test
```

The pre-push hook runs the heavier verification path:

```bash
npm run verify:push
```

That includes the library build and the Storybook build. The split keeps normal commits
reasonably fast while still catching packaging issues before pushing.

## CI

GitHub Actions runs on pushes and pull requests to `main`:

1. Install dependencies with `npm ci`.
2. Run lint.
3. Run typecheck.
4. Run tests.
5. Build the library.
6. Build Storybook.

This mirrors the local workflow while keeping the heavier build checks in CI.

## Future Improvements

- Add roving tabindex and arrow-key navigation for accordion headers.
- Add visual regression coverage for Storybook stories.
- Add a package publishing flow with changesets.
- Add a theme provider once more components share tokens.
- Add bundle-size checks after the package grows beyond this seed component.
- Add a small ADR folder if the component library grows beyond a handful of components.
