import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Input from '../ui/Input.jsx'

function PasswordInput({ id, label = 'Password', ...inputProps }) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="relative">
      <Input
        {...inputProps}
        autoComplete={inputProps.autoComplete || 'current-password'}
        className="pr-12"
        id={id}
        label={label}
        type={isVisible ? 'text' : 'password'}
      />
      <button
        aria-label={isVisible ? 'Hide password' : 'Show password'}
        aria-pressed={isVisible}
        className="absolute right-2 top-[1.875rem] inline-flex size-9 items-center justify-center rounded-control text-secondary-text transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
        disabled={inputProps.disabled}
        onClick={() => setIsVisible((visible) => !visible)}
        type="button"
      >
        {isVisible ? (
          <EyeOff aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Eye aria-hidden="true" className="h-5 w-5" />
        )}
      </button>
    </div>
  )
}

export default PasswordInput
