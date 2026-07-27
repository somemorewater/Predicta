import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'
import styles from './Input.module.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, id, ...rest }, ref) => {
    return (
      <div className={styles.field}>
        {label && <label htmlFor={id} className={styles.label}>{label}</label>}
        <div className={styles.inputWrap}>
          {icon && <span className={styles.icon}>{icon}</span>}
          <input
            ref={ref}
            id={id}
            className={clsx(styles.input, icon && styles.hasIcon, error && styles.error, className)}
            aria-invalid={!!error}
            {...rest}
          />
        </div>
        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    )
  }
)
Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    return (
      <div className={styles.field}>
        {label && <label htmlFor={id} className={styles.label}>{label}</label>}
        <textarea
          ref={ref}
          id={id}
          className={clsx(styles.input, styles.textarea, error && styles.error, className)}
          aria-invalid={!!error}
          {...rest}
        />
        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'
