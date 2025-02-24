"use client"

import type React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary"
  children: React.ReactNode
  className?: string
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const baseStyle = `
    py-2 px-4 rounded-md font-semibold
    focus:outline-none focus:ring-2 focus:ring-offset-1
    transition-colors duration-300
  `

  const primaryStyle = `
    bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500
  `

  const secondaryStyle = `
    bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-300
  `

  let style = `${baseStyle} ${className}`

  if (variant === "primary") {
    style = `${style} ${primaryStyle}`
  } else if (variant === "secondary") {
    style = `${style} ${secondaryStyle}`
  }

  return (
    <button {...props} className={style}>
      {children}
    </button>
  )
}

