import './Input.scss'
import React from 'react'
import { classNames } from '../utils/classNames'
import { HelpText, type HelpTextVariant } from './HelpText'
import { Label } from './Label'

export type TextAreaVariant = 'primary'

export interface TextAreaProps extends React.ComponentPropsWithoutRef<'textarea'> {
  label: string
  accessibilityLabel?: string
  hideLabel?: boolean
  helpText?: string
  helpTextVariant?: HelpTextVariant
  variant?: TextAreaVariant
  id?: string
  errors?: string[]
  fullWidth?: boolean
}

export function TextArea({
  id,
  label,
  className,
  accessibilityLabel,
  hideLabel = false,
  helpText,
  helpTextVariant,
  variant = 'primary',
  disabled,
  name,
  errors,
  fullWidth = false,
  ...props
}: TextAreaProps) {
  const identifier = id || name
  return (
    <div
      className={classNames('input-group', variant, className, {
        invalid: errors?.length,
        'full-width': fullWidth,
      })}
    >
      {!hideLabel && (
        <Label required={props.required} htmlFor={identifier}>
          {label}
        </Label>
      )}
      <div className="input-container">
        <textarea
          id={identifier}
          disabled={disabled}
          name={name}
          aria-label={accessibilityLabel || label}
          title={accessibilityLabel || label}
          {...props}
        />
      </div>
      <HelpText helpText={helpText} errors={errors} variant={helpTextVariant} />
    </div>
  )
}
