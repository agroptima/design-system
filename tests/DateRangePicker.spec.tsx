import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { DateRangePicker } from '../src/atoms/DatePicker/DateRangePicker'

describe('DateRangePicker', () => {
  it('renders with expected footer, language and month for a range type', () => {
    const { getByText } = render(
      <DateRangePicker
        defaultValue={{ from: '2025-01-12', to: '2025-01-20' }}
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
    expect(
      getByText('Rango de fechas seleccionado: desde 12/1/2025 a 20/1/2025'),
    ).toBeInTheDocument()
  })

  it('renders with input that shows date picker value', () => {
    const { getByRole } = render(
      <DateRangePicker
        defaultValue={{ from: '2025-01-12', to: '2025-01-20' }}
        onSelect={() => jest.fn()}
        lng={'es'}
        withInput
      />,
    )

    expect(getByRole('textbox')).toHaveValue('12/1/2025 - 20/1/2025')
  })

  it('updates the selected range when defaultValue changes', () => {
    const { getByRole, rerender } = render(
      <DateRangePicker
        defaultValue={{ from: '2025-01-12', to: '2025-01-20' }}
        lng={'es'}
        withInput
      />,
    )

    rerender(
      <DateRangePicker
        defaultValue={{ from: '2025-02-03', to: '2025-02-10' }}
        lng={'es'}
        withInput
      />,
    )

    expect(getByRole('textbox')).toHaveValue('3/2/2025 - 10/2/2025')
  })

  it('clears the selected range with the clear button', () => {
    const onSelect = jest.fn()
    const { getByRole, queryByRole } = render(
      <DateRangePicker
        defaultValue={{ from: '2025-01-12', to: '2025-01-20' }}
        onSelect={onSelect}
        lng={'es'}
        withInput
      />,
    )

    fireEvent.click(getByRole('button', { name: 'Borrar fechas' }))

    expect(onSelect).toHaveBeenCalledWith({ from: '', to: '' })
    expect(getByRole('textbox')).toHaveValue('')
    expect(
      queryByRole('button', { name: 'Borrar fechas' }),
    ).not.toBeInTheDocument()
    expect(queryByRole('grid')).not.toBeInTheDocument()
  })

  it('does not render the clear button without a selected range', () => {
    const { getByRole, queryByRole } = render(
      <DateRangePicker lng={'es'} withInput />,
    )

    expect(getByRole('textbox')).toHaveValue('')
    expect(
      queryByRole('button', { name: 'Borrar fechas' }),
    ).not.toBeInTheDocument()
  })

  it('submits a single form field with the selected range in ISO format', () => {
    const { container } = render(
      <form>
        <DateRangePicker
          defaultValue={{ from: '2025-01-12', to: '2025-01-20' }}
          lng={'es'}
          name="period"
          withInput
        />
      </form>,
    )

    const formData = new FormData(container.querySelector('form')!)

    expect(formData.getAll('period')).toEqual(['2025-01-12 - 2025-01-20'])
  })

  it('submits an empty value without a selected range', () => {
    const { container } = render(
      <form>
        <DateRangePicker lng={'es'} name="period" withInput />
      </form>,
    )

    const formData = new FormData(container.querySelector('form')!)

    expect(formData.getAll('period')).toEqual([''])
  })
})
