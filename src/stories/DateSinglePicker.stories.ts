import type { StoryObj } from '@storybook/nextjs'
import { DateSinglePicker } from '../atoms/DatePicker/DateSinglePicker'

const meta = {
  title: 'Design System/Atoms/DateSinglePicker',
  component: DateSinglePicker,
  parameters: {
    docs: {
      description: {
        component:
          '<h2>Usage guidelines</h2>' +
          '<p>DateRangePicker component allows users to select past, present, or future dates in a visual way in range or single format. To avoid problems with Chromatic builds, always add a defaultValue.</p>',
      },
    },
  },
  tags: ['autodocs', 'Data entry components'],
  argTypes: {
    variant: {
      description: 'Component variant used',
    },
    onSelect: {
      description: 'Component onSelect callback',
    },
    selected: {
      description: 'Selected date or date range',
    },
    minDate: {
      description:
        'Optional ISO date (YYYY-MM-DD). Days before it are disabled and previous months cannot be navigated',
    },
    lng: {
      description: 'String with the locale to be used on the translations',
    },
    name: {
      description: 'Optional parameter for custom name input',
    },
    required: {
      description: 'Optional parameter to require selecting a date',
    },
    className: {
      description: 'Optional parameter to add styles by className',
    },
    withInput: {
      description: 'Optional input to read and select the date',
      control: {
        type: 'boolean',
        default: false,
      },
    },
    label: {
      description: 'Optional label for input',
      control: {
        type: 'string',
        default: 'Date',
      },
    },
    helpText: {
      description: 'Optional help text shown below the input',
    },
    helpTextVariant: {
      description:
        'Optional help text variant that renders its icon before the help text (only with `withInput`). Ignored when there are errors',
    },
    fullWidth: {
      description:
        'Makes the DateSinglePicker take the full width of the container',
      type: 'boolean',
    },
  },
}

const figmaPrimaryDesign = {
  design: {
    type: 'figma',
    url: 'https://www.figma.com/design/DN2ova21vWqCRvPspBXgI1/Design-System?node-id=3665-571&m=dev',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const WithSingleDateSelected: Story = {
  args: {
    variant: 'primary',
    onSelect: (date) => console.log('onSelect date:', date),
    defaultValue: '2024-01-20',
    lng: 'en',
  },
  parameters: figmaPrimaryDesign,
}

export const SingleDatePickerWithInput: Story = {
  args: {
    variant: 'primary',
    onSelect: (date) => console.log('onSelect date:', date),
    defaultValue: '2024-01-20',
    lng: 'en',
    withInput: true,
  },
  parameters: figmaPrimaryDesign,
}

export const SingleDatePickerWithMinDate: Story = {
  args: {
    variant: 'primary',
    onSelect: (date) => console.log('onSelect date:', date),
    defaultValue: '2024-01-20',
    minDate: '2024-01-15',
    lng: 'en',
  },
  parameters: figmaPrimaryDesign,
}

export const SingleDatePickerWithErrors: Story = {
  args: {
    variant: 'primary',
    onSelect: (date) => console.log('onSelect date:', date),
    defaultValue: '2024-01-20',
    lng: 'en',
    errors: ['Date is required', 'Another error'],
  },
  parameters: figmaPrimaryDesign,
}
