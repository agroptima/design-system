import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { Button } from '../src/atoms/Button'
import { CheckableTag, CheckableTagGroup } from '../src/atoms/CheckableTag'
import {
  NotificationCenter,
  NotificationHeader,
  NotificationLine,
  NotificationList,
} from '../src/atoms/Notification'

describe('NotificationCenter', () => {
  it('keeps its content mounted while closed when keepMounted', () => {
    const { getByText } = render(
      <NotificationCenter keepMounted>
        <NotificationList>
          <NotificationLine
            title="Trophy: Parting on Good Terms"
            clearAccessibilityLabel="Clear notification"
            date="Jan 04"
            onClear={() => {}}
          >
            Good terms? No. I&apos;m here to burn bridges.
          </NotificationLine>
        </NotificationList>
      </NotificationCenter>,
    )

    expect(getByText('Trophy: Parting on Good Terms')).toBeInTheDocument()
  })

  it('renders with expected content and buttons when opened', async () => {
    const user = userEvent.setup()
    const { getByText, getAllByLabelText, getByLabelText } = render(
      <NotificationCenter>
        <NotificationHeader
          title="Notifications"
          actions={
            <Button
              onClick={() => alert('mark all as read')}
              label="Mark all as read"
            />
          }
        >
          <CheckableTagGroup>
            <CheckableTag
              variant="primary"
              label="All"
              aria-label="All notifications"
              onSelect={() => alert('click')}
              isChecked={true}
            />
            <CheckableTag
              variant="primary"
              label="Errors"
              aria-label="Notification errors"
              onSelect={() => alert('click')}
              isChecked={false}
            />
            <CheckableTag
              variant="primary"
              label="Updates"
              aria-label="Notification updates"
              onSelect={() => alert('click')}
              isChecked={false}
            />
          </CheckableTagGroup>
        </NotificationHeader>
        <NotificationList>
          <NotificationLine
            title="Trophy: Parting on Good Terms"
            clearAccessibilityLabel="Clear notification"
            date="Jan 04"
            onClick={() => alert('Notification clicked')}
            onClear={() => alert('Notification cleared')}
          >
            Good terms? No. I&apos;m here to burn bridges.
          </NotificationLine>
          <NotificationLine
            title="New SHf game patch update"
            clearAccessibilityLabel="Clear notification"
            date="Dec 29"
            isRead={true}
            onClear={() => alert('Notification cleared')}
          >
            Fixes a bug when saving the game in certain conditions.
          </NotificationLine>
        </NotificationList>
      </NotificationCenter>,
    )

    await user.click(getByLabelText('Open notifications center'))

    expect(getByText('All')).toBeInTheDocument()
    expect(getByText('Errors')).toBeInTheDocument()
    expect(getByText('Updates')).toBeInTheDocument()
    expect(getByText(/Mark all as read/i)).toBeInTheDocument()

    expect(getByText('Trophy: Parting on Good Terms')).toHaveClass(
      'notification-line-title',
    )
    expect(getByText('Jan 04')).toHaveClass('notification-line-date')
    expect(
      getByText("Good terms? No. I'm here to burn bridges."),
    ).toBeInTheDocument()
    expect(getByText('New SHf game patch update')).toHaveClass(
      'notification-line-title',
    )
    expect(getByText('Dec 29')).toBeInTheDocument()
    expect(
      getByText('Fixes a bug when saving the game in certain conditions.'),
    ).toBeInTheDocument()
    expect(getAllByLabelText('Clear notification')).toHaveLength(2)
  })
})
