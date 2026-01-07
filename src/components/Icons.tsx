
import {
  Sun,
  Moon,
  Menu,
  X,
  type LucideProps,
  
} from 'lucide-react';

import type { JSX } from 'react/jsx-runtime';
/**
 * A map of available Lucide icons used in the app.
 * Extend this object to add more icons.
 */
const ICONS = {
  Sun,
  Moon,
  Menu,
  X,
} as const;

/**
 * Union type of all valid icon names.
 * Example: "Check"
 */
export type IconName = keyof typeof ICONS;

/**
 * Props for the Icon component.
 */
export interface IconProps extends LucideProps {
  /**
   * The name of the icon to render.
   * Must be one of the keys from the ICONS object.
   */
  name: IconName;

  /**
   * Variant for the icon.
   * Can be used to apply different styles to the icon.
   */
}

/**
 * Icon component wrapper for Lucide icons.
 *
 * Provides type-safe access to a predefined set of icons and applies
 * consistent styling across the application.
 *
 * @example
 * ```tsx
 * // Default usage
 * <Icon name="Check" />
 *
 * // Custom size and color
 * <Icon name="Check" size={24} color="green" />
 *
 * // With absolute variant (e.g., inside an input field)
 * <Icon name="Check" varient="absolute" className="text-gray-500" />
 * ```
 */



export function Icon({
  name,
  className,
  size = 16,
  color = '#7a8799',
  ...props
}: IconProps): JSX.Element | null {
  const Component = ICONS[name];

  if (!Component) return null;

  return (
    <Component
      aria-label={name}
      {...props}
      size={size}
      color={color}
      className={ className}
    />
  );
}
