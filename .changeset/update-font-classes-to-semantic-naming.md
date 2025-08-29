---
"@workspace/ui": minor
"web": patch
---

Update font utility classes to semantic naming (font-primary/font-secondary)

- Add font-primary class for Poppins (English/Latin text)
- Add font-secondary class for Pretendard (Korean/CJK text)
- Keep legacy classes (font-pretendard, font-korean) for backward compatibility
- Update design tokens with semantic font family naming
- Update Typography stories to showcase new class names and default font behavior
- Demonstrate default font fallbacks for both English and Korean when no font class is specified