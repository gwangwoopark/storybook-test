import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "@workspace/ui/components/button";
import { ChevronRight, GitBranch, Loader2 } from "@workspace/ui/components/icons";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A versatile button component with multiple variants and sizes, built with shadcn/ui patterns."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    children: { 
      control: "text", 
      defaultValue: "Button",
      description: "The content of the button"
    },
    variant: {
      control: "select",
      options: [
        "default",
        "destructive", 
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
      description: "The visual style variant of the button"
    },
    size: { 
      control: "radio", 
      options: ["sm", "default", "lg", "xl", "icon"],
      description: "The size of the button"
    },
    asChild: { 
      control: "boolean",
      description: "When true, the button will render as its child element"
    },
    disabled: {
      control: "boolean",
      description: "Whether the button is disabled"
    },
    onClick: { action: "clicked" },
  },
  args: { 
    onClick: fn(),
    children: "Button"
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Variant Stories
export const Default: Story = {
  args: {
    variant: "default",
    children: "Button",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary",
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Destructive",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Ghost",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    children: "Link",
  },
};

export const Icon: Story = {
  render: () => (
    <Button variant="secondary" size="icon">
      <ChevronRight />
    </Button>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Button variant="outline" size="sm">
      <GitBranch /> New Branch
    </Button>
  ),
};

export const Loading: Story = {
  render: () => (
    <Button variant="outline" size="sm">
      <Loader2 className="animate-spin" /> Please wait...
    </Button>
  ),
};

// Size Stories
export const Small: Story = {
  args: {
    size: "sm",
    children: "Small",
  },
};

export const Large: Story = {
  args: {
    size: "lg", 
    children: "Large",
  },
};

// State Stories
export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled",
  },
};

