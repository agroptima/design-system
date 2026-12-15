import { render } from '@testing-library/react'
import { HelpText } from '../src/atoms/HelpText'

describe('HelpText', () => {
  it('should render correctly', () => {
    const text = 'Any help text'
    const { queryByText } = render(<HelpText helpText={text} />)

    expect(queryByText(text)).toBeInTheDocument()
  })

  it('should render errors', () => {
    const text = 'Any help text'
    const anError = 'An error'
    const anotherError = 'Another error'

    const { queryByText } = render(
      <HelpText helpText={text} errors={[anError, anotherError]} />,
    )

    expect(queryByText(text)).not.toBeInTheDocument()
    expect(queryByText(anError)).toBeInTheDocument()
    expect(queryByText(anotherError)).toBeInTheDocument()
  })

  describe('with variant', () => {
    it('should not render an icon by default', () => {
      const { container } = render(<HelpText helpText="Any help text" />)

      expect(container.querySelector('.icon')).not.toBeInTheDocument()
    })

    it('should render the variant icon before the help text', () => {
      const text = 'Any help text'
      const { container, getByText } = render(
        <HelpText helpText={text} variant="warning" />,
      )

      const icon = container.querySelector('.icon')
      expect(icon).toHaveClass('icon warning')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(icon?.nextElementSibling).toBe(getByText(text))
    })

    it('should not render the variant icon when there are errors', () => {
      const text = 'Any help text'
      const anError = 'An error'
      const { container, queryByText } = render(
        <HelpText helpText={text} errors={[anError]} variant="warning" />,
      )

      expect(container.querySelector('.icon')).not.toBeInTheDocument()
      expect(queryByText(text)).not.toBeInTheDocument()
      expect(queryByText(anError)).toBeInTheDocument()
    })
  })
})
