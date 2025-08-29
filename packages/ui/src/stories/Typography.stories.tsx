import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";

// Create a simple Typography component for interactive stories
interface TypographyProps {
  children: string;
  fontFamily: "font-primary" | "font-secondary" | "font-mono" | "default";
  fontSize: "text-xs" | "text-sm" | "text-base" | "text-lg" | "text-xl" | "text-2xl" | "text-3xl" | "text-4xl" | "semantic";
  fontWeight: "font-light" | "font-normal" | "font-medium" | "font-semibold" | "font-bold";
  element: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "div" | "code";
}

const Typography = ({ children, fontFamily, fontSize, fontWeight, element }: TypographyProps) => {
  const fontClass = fontFamily === "default" ? "" : fontFamily;
  
  // Don't apply fontSize class when using "semantic" - let HTML elements use their natural sizes
  const sizeClass = fontSize === "semantic" ? "" : fontSize;
  
  const className = `${fontClass} ${sizeClass} ${fontWeight}`.trim();
  
  // Use React.createElement for dynamic element creation
  return React.createElement(
    element,
    { className },
    children
  );
};

const meta = {
  title: "UI/Typography",
  component: Typography,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Interactive typography component showcasing Poppins (primary) and Pretendard (secondary) fonts with full customization controls."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      defaultValue: "The quick brown fox jumps over the lazy dog\n다람쥐 헌 쳇바퀴에 타고파",
      description: "The text content to display"
    },
    fontFamily: {
      control: "select",
      options: ["font-primary", "font-secondary", "font-mono", "default"],
      defaultValue: "font-primary",
      description: "Font family - primary (Poppins), secondary (Pretendard), mono (Geist Mono), or browser default"
    },
    fontSize: {
      control: "select",
      options: ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl", "semantic"],
      defaultValue: "text-base",
      description: "Font size using Tailwind scale, or 'semantic' to use HTML element's natural size"
    },
    fontWeight: {
      control: "select", 
      options: ["font-thin", "font-extralight", "font-light", "font-normal", "font-medium", "font-semibold", "font-bold", "font-extrabold", "font-black"],
      defaultValue: "font-normal",
      description: "Font weight from light to bold"
    },
    element: {
      control: "select",
      options: ["p", "h1", "h2", "h3", "h4", "h5", "h6", "span", "div"],
      defaultValue: "p",
      description: "HTML element to render"
    }
  },
  args: {
    children: "The quick brown fox jumps over the lazy dog",
    fontFamily: "font-primary",
    fontSize: "text-base",
    fontWeight: "font-normal",
    element: "p"
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Story (Main)
export const Default: Story = {
  args: {
    children: "The quick brown fox jumps over the lazy dog 다람쥐 헌 쳇바퀴에 타고파",
    fontFamily: "font-primary",
    fontSize: "text-base", 
    fontWeight: "font-normal",
    element: "p"
  },
};

// Font Family Examples
export const Primary: Story = {
  args: {
    children: "Primary font - perfect for English and Latin text",
    fontFamily: "font-primary",
    fontSize: "text-lg",
    fontWeight: "font-normal",
    element: "p"
  },
};

export const Secondary: Story = {
  args: {
    children: "보조 폰트 - 한국어 및 CJK 텍스트에 최적화",
    fontFamily: "font-secondary", 
    fontSize: "text-lg",
    fontWeight: "font-normal",
    element: "p"
  },
};

export const Monospace: Story = {
  args: {
    children: "const code = 'example'; // Monospace font for code",
    fontFamily: "font-mono",
    fontSize: "text-base",
    fontWeight: "font-normal", 
    element: "code"
  },
};

export const DefaultFont: Story = {
  args: {
    children: "Browser default font fallback (no font class)",
    fontFamily: "default",
    fontSize: "text-base",
    fontWeight: "font-normal",
    element: "p"
  },
};

// Size Examples
export const Heading1: Story = {
  args: {
    children: "Main Heading (Semantic H1 Size)",
    fontFamily: "font-primary",
    fontSize: "semantic",
    fontWeight: "font-bold",
    element: "h1"
  },
};

export const Heading2: Story = {
  args: {
    children: "Section Heading (Semantic H2 Size)",
    fontFamily: "font-primary",
    fontSize: "semantic",
    fontWeight: "font-bold",
    element: "h2"
  },
};

export const BodyText: Story = {
  args: {
    children: "Body text for main content and paragraphs",
    fontFamily: "font-primary", 
    fontSize: "text-base",
    fontWeight: "font-normal",
    element: "p"
  },
};

export const Caption: Story = {
  args: {
    children: "Small caption text for labels and metadata",
    fontFamily: "font-primary",
    fontSize: "text-xs", 
    fontWeight: "font-normal",
    element: "span"
  },
};

// Weight Examples
export const Light: Story = {
  args: {
    children: "Light weight text (300)",
    fontFamily: "font-primary",
    fontSize: "text-lg",
    fontWeight: "font-light",
    element: "p"
  },
};

export const Bold: Story = {
  args: {
    children: "Bold weight text (700)",
    fontFamily: "font-primary", 
    fontSize: "text-lg",
    fontWeight: "font-bold",
    element: "p"
  },
};

// Mixed Language Example
export const MixedLanguage: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="text-base">
        <span className="font-primary">English text with</span>
        <span className="font-secondary"> 한국어 텍스트</span>
        <span className="font-primary"> mixed together</span>
      </p>
      <p className="text-sm text-muted-foreground">
        Uses font-primary for English and font-secondary for Korean
      </p>
    </div>
  ),
};

// Semantic vs Override Size Comparison
export const SemanticVsOverride: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Semantic Sizes (Natural HTML element sizes)</h3>
        <div className="space-y-2">
          <h1 className="font-primary font-bold">H1 - Semantic Size</h1>
          <h2 className="font-primary font-bold">H2 - Semantic Size</h2>
          <h3 className="font-primary font-bold">H3 - Semantic Size</h3>
          <p className="font-primary">P - Semantic Size</p>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Tailwind Override Sizes</h3>
        <div className="space-y-2">
          <h1 className="font-primary font-bold text-base">H1 - text-base Override</h1>
          <h2 className="font-primary font-bold text-lg">H2 - text-lg Override</h2>
          <h3 className="font-primary font-bold text-xl">H3 - text-xl Override</h3>
          <p className="font-primary text-2xl">P - text-2xl Override</p>
        </div>
      </div>
      
      <p className="text-xs text-muted-foreground">
        Choose "semantic" fontSize to let HTML elements use their natural sizes, 
        or select specific Tailwind classes to override them.
      </p>
    </div>
  ),
};