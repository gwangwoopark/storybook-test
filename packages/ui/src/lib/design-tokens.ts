/**
 * Design System Tokens
 * 
 * Centralized design decisions for the monorepo
 */

export const designTokens = {
  typography: {
    fontFamily: {
      // Modern semantic naming
      primary: 'var(--font-sans)', // Poppins (English/Latin)
      secondary: 'var(--font-pretendard)', // Pretendard (Korean/CJK)
      mono: 'var(--font-mono)', // Geist Mono
      
      // Legacy/specific naming (for backward compatibility)
      sans: 'var(--font-sans)', // Poppins
      pretendard: 'var(--font-pretendard)', // Pretendard 
      korean: 'var(--font-pretendard)', // Alias for Korean text
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    }
  },
  
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
  },
  
  colors: {
    // These will reference CSS custom properties
    primary: 'var(--primary)',
    secondary: 'var(--secondary)',
    destructive: 'var(--destructive)',
    muted: 'var(--muted)',
  }
} as const

export type DesignTokens = typeof designTokens