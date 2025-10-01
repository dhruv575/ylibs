import * as React from "react"
import './button.css'

const Button = React.forwardRef(({ className = '', variant = "default", size = "default", disabled, children, ...props }, ref) => {
  const classNames = [
    'button',
    `button-${variant}`,
    `button-${size}`,
    disabled ? 'button-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classNames}
      ref={ref}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
})
Button.displayName = "Button"

export { Button }
