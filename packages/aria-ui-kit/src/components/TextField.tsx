import { useState } from 'react'
import {
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  Button,
  composeRenderProps,
  FieldError,
  Input,
  Label,
  Text,
  TextArea,
  type ValidationResult,
} from 'react-aria-components'
import { cx } from '../lib/cx'
import { fieldDescription, fieldError, fieldInput, fieldLabel } from '../lib/styles'

export interface TextFieldProps extends AriaTextFieldProps {
  label?: string
  description?: string
  placeholder?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  /** `type="password"` adds a show/hide eye button inside the field. */
  /** Render a multi-line textarea instead of an input. */
  multiline?: boolean
}

/**
 * Label, input, description and error are associated by React Aria (`aria-labelledby`,
 * `aria-describedby`, `aria-invalid`), so a screen reader hears all of it on focus.
 */
export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  multiline,
  ...props
}: TextFieldProps) {
  const [revealed, setRevealed] = useState(false)
  const isPassword = props.type === 'password' && !multiline
  return (
    <AriaTextField
      {...props}
      className={composeRenderProps(props.className, (className) => cx('flex flex-col gap-1', className))}
    >
      {label && <Label className={fieldLabel}>{label}</Label>}
      {multiline ? (
        <TextArea placeholder={placeholder} rows={3} className={fieldInput} />
      ) : isPassword ? (
        <div className="relative">
          <Input
            placeholder={placeholder}
            type={revealed ? 'text' : 'password'}
            className={cx(fieldInput, 'pr-10')}
          />
          <Button
            aria-label={revealed ? 'Hide password' : 'Show password'}
            aria-pressed={revealed}
            onPress={() => setRevealed((value) => !value)}
            className={cx(
              'absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-fg-muted',
              'hover:bg-surface-2 hover:text-fg outline-none focus-visible:ring-2 focus-visible:ring-focus',
            )}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {revealed ? (
                <>
                  <path d="M3 3l18 18" />
                  <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3.2 4M6.7 6.7C4 8.5 2.5 12 2.5 12S6 19 12 19a9.7 9.7 0 0 0 4.2-.9" />
                  <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                </>
              ) : (
                <>
                  <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </Button>
        </div>
      ) : (
        <Input placeholder={placeholder} className={fieldInput} />
      )}
      {description && (
        <Text slot="description" className={fieldDescription}>
          {description}
        </Text>
      )}
      <FieldError className={fieldError}>{errorMessage}</FieldError>
    </AriaTextField>
  )
}

export interface SearchFieldProps extends AriaSearchFieldProps {
  label?: string
  placeholder?: string
}

/** Search input with a clear button; Escape clears, and the clear button is hidden when empty. */
export function SearchField({ label, placeholder = 'Search…', ...props }: SearchFieldProps) {
  return (
    <AriaSearchField
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cx('group flex flex-col gap-1', className),
      )}
    >
      {label && <Label className={fieldLabel}>{label}</Label>}
      <div className="relative">
        <Input
          placeholder={placeholder}
          className={cx(fieldInput, 'pr-8 [&::-webkit-search-cancel-button]:hidden')}
        />
        <Button
          aria-label="Clear search"
          className={cx(
            'absolute right-1 top-1/2 -translate-y-1/2 rounded p-1 text-fg-muted hover:bg-surface-2',
            'outline-none focus-visible:ring-2 focus-visible:ring-focus',
            'group-data-[empty]:hidden',
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </Button>
      </div>
    </AriaSearchField>
  )
}
