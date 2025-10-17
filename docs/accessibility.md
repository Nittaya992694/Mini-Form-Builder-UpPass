# Accessibility Checklist

- All inputs have associated labels (label for/id).
- Required fields show visible indicator and errors use role="alert".
- First invalid input receives focus via focus-on-error directive.
- Keyboard accessible actions:
  - Buttons and form controls are standard HTML elements.
  - Drag handle shows a visible control; library supports keyboard reordering improvement suggestions.
- Color contrast: use accessible color combinations; verify with tools.
- Screen reader friendly messages: toast is visual only; consider aria-live announcement for screen readers.
