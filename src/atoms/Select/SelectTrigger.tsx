import React from 'react'
import { classNames } from '../../utils/classNames'
import { IconButton } from '../Button'
import { Icon } from '../Icon'

export interface SelectTriggerProps {
  id?: string
  label: string
  clearAccessibilityLabel: string
  invalid: boolean
  disabled?: boolean
  loading?: boolean
  isOpen: boolean
  isEmpty: boolean
  hideLabel?: boolean
  onClick: () => void
  onClear: (event: React.MouseEvent) => void
  children: React.ReactNode
  buttonRef: React.RefObject<HTMLButtonElement | null>
}

export function SelectTrigger({
  id,
  label,
  invalid,
  disabled,
  loading = false,
  isOpen,
  hideLabel = false,
  clearAccessibilityLabel,
  onClick,
  onClear,
  isEmpty,
  children,
  buttonRef,
}: SelectTriggerProps) {
  const isDisabled = disabled || loading
  const handleClear = (event: React.MouseEvent) => {
    if (isDisabled) return
    onClear(event)
  }
  return (
    <div className={classNames('select-container', { disabled: isDisabled })}>
      <button
        id={id}
        ref={buttonRef}
        type="button"
        role="combobox"
        className="select"
        tabIndex={0}
        onClick={onClick}
        aria-label={hideLabel ? label : undefined}
        aria-controls={`${id}-options`}
        aria-expanded={isOpen}
        aria-invalid={invalid}
        aria-busy={loading || undefined}
        disabled={isDisabled}
      >
        <span>{children}</span>
        <Icon
          size="3"
          name={rightIconName(loading, isOpen)}
          visible={isEmpty || loading}
          decorative
        />
      </button>
      <IconButton
        type="button"
        tabIndex={-1}
        size="3"
        icon="Close"
        className="clear-button"
        accessibilityLabel={clearAccessibilityLabel}
        onClick={handleClear}
        visible={!isEmpty && !loading}
      />
    </div>
  )
}

function rightIconName(loading: boolean, isOpen: boolean) {
  if (loading) return 'Loading'
  return isOpen ? 'AngleUp' : 'AngleDown'
}
