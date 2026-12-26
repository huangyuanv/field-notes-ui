# Field Notes — a browser UI study

An independent, AI-assisted demonstration of an accessible project brief builder for a fence. The three fence profiles are drawn from original SVG geometry. No client data, external fonts, tracking, pricing, quotation service or application backend.

[Open the interactive example](https://huangyuanv.github.io/field-notes-ui/)

- Choose a profile. Enter an approximate length or leave it unknown.
- Select a gate count and the status of the existing fence. Review the text before copying it.
- Changing an option hides the old brief. If clipboard access fails, the text stays selectable.
- Keyboard navigation uses native radio controls. Decimal commas and decimal points are accepted.

Open `index.html` locally or run `node --test geometry.test.cjs` to check the option and validation rules. No dependencies or build step. The illustration shows style only. No personal data is requested, stored or submitted by the example.

This is a sample project, independent of any installer. It does not estimate materials or provide installation advice.

## Standalone embed

[View the single-file snippet](component.txt) for a script-enabled HTML embed. Use the complete snippet inside an otherwise empty block, outside existing form controls. Test it in a staging page that allows inline CSS and JavaScript. The snippet uses a shadow root and container queries. It needs a modern browser and a host that preserves the template and executes the inline script in place. It has no remote resources, telemetry, or form submission.

Regenerate it with `node make-embed.mjs`. Tested in a local Chromium-based host with two instances at once, competing page styles and a narrow column. No live CMS account or specific site integration was tested.
