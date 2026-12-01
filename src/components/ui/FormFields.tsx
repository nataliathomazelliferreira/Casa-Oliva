import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type FieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
}

function Field({ id, label, hint, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

function fieldAttributes({ id, hint, error }: FieldProps, externalDescription?: string) {
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [externalDescription, hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined,
  }
}

type NativeFieldProps<Tag extends 'input' | 'select' | 'textarea'> =
  Omit<ComponentPropsWithoutRef<Tag>, 'id'> & FieldProps

export function Input({ id, label, hint, error, className = '', 'aria-describedby': description, 'aria-invalid': invalid, ...props }: NativeFieldProps<'input'>) {
  const field = { id, label, hint, error }
  return <Field {...field}><input {...props} {...fieldAttributes(field, description)} aria-invalid={error ? true : invalid} className={`field-control ${className}`} /></Field>
}

export function Select({ id, label, hint, error, className = '', 'aria-describedby': description, 'aria-invalid': invalid, ...props }: NativeFieldProps<'select'>) {
  const field = { id, label, hint, error }
  return <Field {...field}><select {...props} {...fieldAttributes(field, description)} aria-invalid={error ? true : invalid} className={`field-control ${className}`} /></Field>
}

export function Textarea({ id, label, hint, error, className = '', 'aria-describedby': description, 'aria-invalid': invalid, ...props }: NativeFieldProps<'textarea'>) {
  const field = { id, label, hint, error }
  return <Field {...field}><textarea {...props} {...fieldAttributes(field, description)} aria-invalid={error ? true : invalid} className={`field-control ${className}`} /></Field>
}
