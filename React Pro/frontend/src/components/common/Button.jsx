import clsx from "clsx"
import { Link } from "react-router-dom"

export default function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  to, // ✅ route support
  className,
  type = "button",
  ...props
}) {
  const isDisabled = disabled || isLoading

  const baseClasses = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all",
    "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
    {
      "bg-primary text-white hover:opacity-90":
        variant === "primary",

      "border border-gray-300 text-textPrimary":
        variant === "outline",

      "text-textPrimary hover:bg-gray-100":
        variant === "ghost",

      "px-3 py-1.5 text-sm": size === "sm",
      "px-4 py-2 text-sm": size === "md",
      "px-6 py-3 text-base": size === "lg",

      "opacity-60 cursor-not-allowed pointer-events-none":
        isDisabled,
    },
    className
  )

  /* ================= LOADING SPINNER ================= */
  const Spinner = (
    <span
      className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
      aria-hidden="true"
    />
  )

  /* ================= LINK BUTTON ================= */
  if (to) {
    return (
      <Link
        to={to}
        aria-disabled={isDisabled}
        className={baseClasses}
        tabIndex={isDisabled ? -1 : 0}
      >
        {isLoading && Spinner}
        <span>{children}</span>
      </Link>
    )
  }

  /* ================= NORMAL BUTTON ================= */
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading}
      aria-disabled={isDisabled}
      className={baseClasses}
      {...props}
    >
      {isLoading && Spinner}
      <span>{children}</span>
    </button>
  )
}
