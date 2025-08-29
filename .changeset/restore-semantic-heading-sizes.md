---
"@workspace/ui": patch
---

Restore semantic heading sizes removed by Tailwind CSS reset

- Add base styles to restore natural H1-H6 heading sizes that Tailwind reset removes
- H1: 2rem (32px) with font-weight 700
- H2: 1.5rem (24px) with font-weight 600  
- H3: 1.25rem (20px) with font-weight 600
- H4: 1.125rem (18px) with font-weight 600
- H5: 1rem (16px) with font-weight 600
- H6: 0.875rem (14px) with font-weight 600
- Fix Typography component semantic sizing to show proper heading hierarchy
- Now "semantic" fontSize option displays proper size differences between heading elements