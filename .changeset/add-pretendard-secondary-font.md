---
"@workspace/ui": minor
"web": patch
---

Add Pretendard as secondary font for Korean/CJK text

- Install Pretendard font via CDN with weights 300-700
- Add font-pretendard and font-korean utility classes
- Update design tokens to include Pretendard font family
- Configure Storybook to load and display Pretendard font
- Create Typography stories showcasing both Poppins and Pretendard
- Enable mixed-language typography support (Latin + Korean)
- Optimize font loading for better performance