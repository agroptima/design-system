import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Option } from '../src/atoms/Select'
import { Select } from '../src/atoms/Select'

const playstation5 = {
  id: '2',
  label: 'PlayStation 5',
}

const OPTIONS: Option[] = [
  {
    id: '1',
    label: 'Nintendo Switch',
  },
  playstation5,
  {
    id: '3',
    label: 'Xbox Series S/X',
  },
]

describe('Select', () => {
  it('renders', async () => {
    const user = userEvent.setup()

    const { getAllByRole, getByText } = render(
      <Select
        clearAccessibilityLabel="Clear selected option"
        helpText="This text can help you"
        label="Videogames"
        name="example"
        options={OPTIONS}
        placeholder="Select your favourite gaming system..."
      />,
    )
    await user.click(screen.getByLabelText('Videogames'))

    expect(
      getByText(/Select your favourite gaming system.../),
    ).toBeInTheDocument()
    expect(getByText(/This text can help you/i)).toBeInTheDocument()
    expect(getByText(/Switch/i)).toBeInTheDocument()
    expect(getByText(/PlayStation/i)).toBeInTheDocument()
    expect(getByText(/Xbox/i)).toBeInTheDocument()
    expect(getAllByRole('generic')[1]).toHaveClass('select-group primary')
  })

  it('renders the selected option', async () => {
    const user = userEvent.setup()

    render(
      <Select
        defaultValue={playstation5.id}
        clearAccessibilityLabel="Clear selected option"
        helpText="This text can help you"
        label="Videogames"
        name="videogames"
        options={OPTIONS}
        placeholder="Select your favourite gaming system..."
      />,
    )

    await user.click(screen.getByLabelText('Videogames'))
    await user.click(screen.getByRole('option', { name: playstation5.label }))
    expect(screen.getByLabelText('Videogames')).toHaveTextContent(
      playstation5.label,
    )
  })

  it('renders with errors', () => {
    const { getByText } = render(
      <Select
        clearAccessibilityLabel="Clear selected option"
        errors={['error1', 'error2']}
        helpText="This text can help you"
        label="Videogames"
        name="select-videogames"
        onChange={() => {}}
        options={OPTIONS}
        placeholder="Select your favourite gaming system..."
      />,
    )

    expect(getByText(/error1/i)).toBeInTheDocument()
    expect(getByText(/error2/i)).toBeInTheDocument()
  })
  it('clears option selected', async () => {
    const mockChange = jest.fn()
    const user = userEvent.setup()
    const placeholder = 'Select your favourite gaming system...'
    const { getByText } = render(
      <Select
        defaultValue="2"
        helpText="This text can help you"
        clearAccessibilityLabel="Clear selected option"
        label="Videogames"
        searchLabel="Search"
        name="select-videogames"
        options={OPTIONS}
        placeholder={placeholder}
        onChange={mockChange}
      />,
    )

    await user.click(screen.getByRole('button', { name: /clear/i }))

    expect(getByText(placeholder)).toBeInTheDocument()
    expect(mockChange).toHaveBeenCalledWith('')
  })

  it('return filtered options by search', async () => {
    const user = userEvent.setup()
    const { queryByText, getByText } = render(
      <Select
        clearAccessibilityLabel="Clear selected option"
        label="Videogames"
        name="select-videogames"
        isSearchable
        options={OPTIONS}
      />,
    )

    await user.click(screen.getByLabelText('Videogames'))
    await user.type(screen.getByRole('textbox'), ' PlaySta')

    expect(getByText('PlayStation 5')).toBeInTheDocument()
    expect(queryByText('Nintendo Switch')).not.toBeInTheDocument()
    expect(queryByText('Xbox Series S/X')).not.toBeInTheDocument()
  })
  it('deselects when click on deselect button', async () => {
    const user = userEvent.setup()
    const placeholder = 'Select your favourite gaming system...'
    const handleSubmit = jest.fn()

    render(
      <form onSubmit={handleSubmit}>
        <Select
          clearAccessibilityLabel="Clear selected option"
          label="Videogames"
          name="select-videogames"
          isSearchable
          placeholder={placeholder}
          defaultValue={playstation5.id}
          options={OPTIONS}
        />
      </form>,
    )

    await user.click(screen.getByLabelText(/clear/i))

    expect(screen.getByLabelText('Videogames')).toHaveTextContent(placeholder)
    expect(handleSubmit).toHaveBeenCalledTimes(0)
  })
  it('disables deselect button when is disabled', async () => {
    const user = userEvent.setup()
    render(
      <Select
        clearAccessibilityLabel="Clear selected option"
        label="Videogames"
        name="select-videogames"
        isSearchable
        disabled
        defaultValue={playstation5.id}
        options={OPTIONS}
      />,
    )

    await user.click(screen.getByLabelText(/clear/i))

    expect(screen.getByLabelText('Videogames')).toHaveTextContent(
      playstation5.label,
    )
  })
  it('is disabled and busy while loading', () => {
    render(
      <Select
        clearAccessibilityLabel="Clear selected option"
        label="Videogames"
        name="select-videogames"
        loading
        options={[]}
      />,
    )

    const select = screen.getByLabelText('Videogames')
    expect(select).toBeDisabled()
    expect(select).toHaveAttribute('aria-busy', 'true')
  })
  it('closes when Escape key is pressed', async () => {
    const user = userEvent.setup()
    render(
      <Select
        label="Videogames"
        clearAccessibilityLabel="Clear selected option"
        name="select-videogames"
        isSearchable
        options={OPTIONS}
      />,
    )

    await user.click(screen.getByLabelText('Videogames'))
    expect(screen.getByText(playstation5.label)).toBeInTheDocument()
    await user.keyboard('{Escape}')

    expect(screen.queryByText(playstation5.label)).not.toBeInTheDocument()
  })
})
