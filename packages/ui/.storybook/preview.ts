import type { Preview } from '@storybook/react-vite'
import "../src/styles/globals.css";

// Import Poppins font for Storybook
import { createElement } from 'react'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },

  decorators: [
    (Story) => {
      // Add Google Fonts link for Poppins and Pretendard
      if (typeof window !== 'undefined') {
        // Poppins
        const poppinsLink = document.createElement('link')
        poppinsLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap'
        poppinsLink.rel = 'stylesheet'
        if (!document.querySelector(`link[href="${poppinsLink.href}"]`)) {
          document.head.appendChild(poppinsLink)
        }
        
        // Pretendard
        const pretendardLink = document.createElement('link')
        pretendardLink.href = 'https://cdn.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Regular.woff2'
        pretendardLink.rel = 'preload'
        pretendardLink.as = 'font'
        pretendardLink.type = 'font/woff2'
        pretendardLink.crossOrigin = 'anonymous'
        if (!document.querySelector(`link[href="${pretendardLink.href}"]`)) {
          document.head.appendChild(pretendardLink)
        }
        
        // Add CSS for Pretendard
        const style = document.createElement('style')
        style.textContent = `
          @font-face {
            font-family: 'Pretendard';
            font-weight: 300;
            font-style: normal;
            src: url('https://cdn.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Light.woff2') format('woff2');
          }
          @font-face {
            font-family: 'Pretendard';
            font-weight: 400;
            font-style: normal;
            src: url('https://cdn.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Regular.woff2') format('woff2');
          }
          @font-face {
            font-family: 'Pretendard';
            font-weight: 500;
            font-style: normal;
            src: url('https://cdn.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Medium.woff2') format('woff2');
          }
          @font-face {
            font-family: 'Pretendard';
            font-weight: 600;
            font-style: normal;
            src: url('https://cdn.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-SemiBold.woff2') format('woff2');
          }
          @font-face {
            font-family: 'Pretendard';
            font-weight: 700;
            font-style: normal;
            src: url('https://cdn.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Bold.woff2') format('woff2');
          }
          .font-pretendard, .font-korean {
            font-family: 'Pretendard', ui-sans-serif, system-ui, sans-serif;
          }
        `
        if (!document.querySelector('style[data-pretendard]')) {
          style.setAttribute('data-pretendard', 'true')
          document.head.appendChild(style)
        }
      }
      
      return createElement('div', {
        style: { 
          fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif',
          '--font-sans': 'Poppins, ui-sans-serif, system-ui, sans-serif',
          '--font-pretendard': 'Pretendard, ui-sans-serif, system-ui, sans-serif'
        },
        className: 'font-sans'
      }, createElement(Story))
    }
  ]
};

export default preview;