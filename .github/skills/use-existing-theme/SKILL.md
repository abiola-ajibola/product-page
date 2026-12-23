---
name: use-existing-theme
description: Reuse the existing theme tokens and React components before adding styles or components. Use for UI work, page changes, styling, layout updates, design-system changes, and reusable component extraction.
---

# Use the Existing Theme and Components

Use this skill whenever adding or changing UI. Preserve the project's visual language and avoid duplicate components or one-off styling.

## Workflow

1. **Inventory the design system**
   - Read `src/app/globals.css` for theme variables, fonts, base elements, and color-scheme behavior.
   - Inspect existing components and nearby page/module styles before choosing a structure.
   - Identify existing primitives, reusable variants, CSS modules, and conventions.

2. **Reuse before creating**
   - Reuse an existing component for the same role, interaction, or visual pattern.
   - Prefer extending an existing component with props or variants over copy-pasting markup.
   - Reuse existing CSS classes and theme variables before defining new values.
   - Compose existing primitives for a small section instead of introducing a new wrapper component.

3. **Use theme tokens**
   - Use variables such as `--background`, `--foreground`, `--surface`, `--surface-muted`, `--text-primary`, `--text-secondary`, `--border`, `--primary`, `--primary-hover`, `--primary-foreground`, `--accent`, `--success`, and `--danger`.
   - Use `--font-geist-sans` and `--font-geist-mono` for typography.
   - Do not introduce raw hex, RGB, or HSL values when an existing token expresses the same intent.
   - Do not create duplicate semantic tokens or hard-code a second light/dark palette.
   - If a genuinely missing token is required by a complete UI change, add it to `:root` and the dark `@media` block, then use it consistently. Keep it semantic, not implementation-specific.

4. **Create a reusable component when justified**
   - Extract a component when the same UI pattern will be reused or represents a clear semantic primitive.
   - Give it a focused API, meaningful prop names, sensible defaults, and one responsibility.
   - Prefer `children` or existing composition patterns; avoid boolean-prop explosion.
   - Keep styling in the component or CSS module next to it unless the project uses a stronger established convention.
   - Pass variants through props or class composition, not by duplicating the component.
   - Do not extract a wrapper or helper for a single use unless it improves a real semantic boundary or accessibility.
   - All new components should be in `src/components` directory
   - Each component should be grouped in the same directory as its css-modules file, all stylings for components should use css-modules where possible

5. **Preserve responsive and theme behavior**
   - Match existing spacing, border, radius, shadow, and breakpoint patterns.
   - Keep light/dark mode automatic through CSS variables rather than duplicating component markup.
   - Preserve existing keyboard, focus, reduced-motion, and color-contrast behavior.
   - Use Motion only for meaningful UI transitions and honor the project's existing reduced-motion expectations.

6. **Verify**
   - Inspect both light and dark color variables.
   - Check the smallest relevant build, lint, or test command.
   - Confirm no unnecessary new component or raw color was introduced.

## Implementation Guidance

Prefer:

```tsx
<button className={styles.primaryButton} type="button">
  Continue
</button>
```

```css
.primaryButton {
  color: var(--primary-foreground);
  background: var(--primary);
  border: 1px solid var(--primary);
}

.primaryButton:hover {
  background: var(--primary-hover);
}
```

Avoid:

```css
.oneOffButton {
  color: #ffffff;
  background: #2563eb;
  border: 1px solid #2563eb;
}
```

For repeated product cards, create or reuse a `ProductCard` primitive rather than copying card markup and styles across the page. For a one-time heading section, keep the markup local unless it introduces reusable semantics or accessibility structure.