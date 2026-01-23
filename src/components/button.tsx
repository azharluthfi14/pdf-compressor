"use client";

import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";

import { IcLoader } from "@/assets/icons/IcLoader";
import { cn } from "@/utils/cn";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonVariants {
  variant: Record<ButtonVariant, string>;
  size: Record<ButtonSize, string>;
  iconSize: Record<ButtonSize, string>;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const buttonVariants: ButtonVariants = {
  variant: {
    default: cn("bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"),
    destructive: cn("bg-red-600 text-white hover:bg-red-700 active:bg-red-800"),
    outline: cn(
      "border-2 border-gray-300 bg-transparent hover:bg-gray-100 active:bg-gray-200 text-gray-700",
    ),
    secondary: cn(
      "bg-gray-200 text-gray-900 hover:bg-gray-300 active:bg-gray-400",
    ),
    ghost: cn(
      "bg-transparent hover:bg-gray-100 active:bg-gray-200 text-gray-700",
    ),
    link: cn("bg-transparent underline-offset-4 hover:underline text-blue-600"),
  },
  size: {
    sm: cn("h-8 px-3 text-sm"),
    md: cn("h-10 px-4 text-base"),
    lg: cn("h-12 px-6 text-lg"),
    xl: cn("h-14 px-8 text-xl"),
  },
  iconSize: {
    sm: cn("h-8 w-8 p-0"),
    md: cn("h-10 w-10 p-0"),
    lg: cn("h-12 w-12 p-0"),
    xl: cn("h-14 w-14 p-0"),
  },
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "default",
      size = "md",
      iconOnly = false,
      loading = false,
      disabled = false,
      className,
      leftIcon,
      rightIcon,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50";

    const variantStyles =
      buttonVariants.variant[variant] || buttonVariants.variant.default;
    const sizeStyles = iconOnly
      ? buttonVariants.iconSize[size]
      : buttonVariants.size[size];

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(baseStyles, variantStyles, sizeStyles, className)}
        {...props}
      >
        {loading && <IcLoader />}
        {!loading && leftIcon && leftIcon}
        {!iconOnly && children}
        {!loading && rightIcon && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";
