import './HelpText.scss'
import React from 'react'
import { buildHelpText } from '../../utils/buildHelpText'
import { classNames } from '../../utils/classNames'
import { Icon, type IconType } from '../Icon'

export type HelpTextVariant = 'warning'

const VARIANT_ICONS: Record<HelpTextVariant, IconType> = {
  warning: 'Warning',
}

export interface HelpTextProps {
  helpText?: string
  errors?: string[]
  variant?: HelpTextVariant
}

export function HelpText({
  helpText,
  errors = [],
  variant,
}: HelpTextProps): React.JSX.Element | null {
  if (!helpText && !errors.length) return null

  const helpTexts = buildHelpText(helpText, errors)
  const isInvalid = Boolean(errors.length)
  const showIcon = Boolean(variant) && !isInvalid

  return (
    <ul
      className={classNames('help-text', {
        invalid: isInvalid,
        'with-icon': showIcon,
      })}
    >
      {helpTexts.map((text) => (
        <li key={text}>
          {showIcon && variant && (
            <Icon
              name={VARIANT_ICONS[variant]}
              variant={variant}
              size="4"
              decorative
            />
          )}
          {showIcon ? <span>{text}</span> : text}
        </li>
      ))}
    </ul>
  )
}
