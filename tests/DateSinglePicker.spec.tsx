import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { DateSinglePicker } from '../src/atoms/DatePicker/DateSinglePicker'

describe('DateSinglePicker', () => {
  it('renders with expected footer, language and month for a single type', () => {
    const { getByText } = render(
      <DateSinglePicker
        defaultValue={'2025-01-23'}
        onSelect={() => jest.fn()}
        lng={'es'}
      />,
    )

    expect(getByText('enero 2025')).toBeInTheDocument()
    expect(getByText('lu')).toBeInTheDocument()
    expect(getByText('ma')).toBeInTheDocument()
    expect(getByText('mi')).toBeInTheDocument()
    expect(getByText('ju')).toBeInTheDocument()
    expect(getByText('vi')).toBeInTheDocument()
    expect(getByText('sá')).toBeInTheDocument()
    expect(getByText('do')).toBeInTheDocument()
    expect(getByText('Fecha seleccionada: 23/1/2025')).toBeInTheDocument()
  })
  it('renders with input that show date picker value', () => {
    const { getByRole } = render(
      <DateSinglePicker
        defaultValue={'2025-01-23'}
        onSelect={() => jest.fn()}
        withInput
        lng={'es'}
      />,
    )

    expect(getByRole('textbox')).toHaveValue('23/1/2025')
  })

  it('disables the days before minDate', () => {
    const { getByRole } = render(
      <DateSinglePicker
        defaultValue={'2025-01-23'}
        minDate={'2025-01-20'}
        lng={'es'}
      />,
    )

    expect(getByRole('button', { name: /19 de enero/ })).toBeDisabled()
    expect(getByRole('button', { name: /20 de enero/ })).toBeEnabled()
    expect(getByRole('button', { name: /mes anterior/i })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
  })

  it('clears the selected date with the clear button', () => {
    const onSelect = jest.fn()
    const { getByRole, queryByRole } = render(
      <DateSinglePicker
        defaultValue={'2025-01-23'}
        onSelect={onSelect}
        withInput
        lng={'es'}
      />,
    )

    fireEvent.click(getByRole('button', { name: 'Borrar fecha' }))

    expect(onSelect).toHaveBeenCalledWith('')
    expect(getByRole('textbox')).toHaveValue('')
    expect(
      queryByRole('button', { name: 'Borrar fecha' }),
    ).not.toBeInTheDocument()
    expect(queryByRole('grid')).not.toBeInTheDocument()
  })

  it('does not render the clear button without a selected date', () => {
    const { queryByRole } = render(<DateSinglePicker withInput lng={'es'} />)

    expect(
      queryByRole('button', { name: 'Borrar fecha' }),
    ).not.toBeInTheDocument()
  })
})
