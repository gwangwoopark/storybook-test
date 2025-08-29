---
"@workspace/ui": patch
---

Fix Typography component to support semantic HTML element sizing

- Add "semantic" fontSize option to allow HTML elements to use their natural sizes
- Fix issue where Tailwind fontSize classes were overriding semantic H1, H2, etc. sizes
- Update Heading1 and Heading2 stories to demonstrate semantic sizing
- Add SemanticVsOverride story to showcase the difference between natural and override sizes
- Improve Typography controls documentation with clear size behavior explanation