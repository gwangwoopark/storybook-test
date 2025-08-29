---
"@workspace/ui": patch
---

Fix Typography component dynamic element rendering

- Fix issue where changing the 'element' control in Storybook had no effect
- Replace JSX dynamic element syntax with React.createElement for proper dynamic rendering
- Add React import for createElement support
- Now changing element from 'p' to 'h1', 'h2', etc. properly renders different HTML elements
- Element selector control now works correctly in Storybook interface