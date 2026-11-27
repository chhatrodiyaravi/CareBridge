export const volunteerNotifications = [
  {
    id: 'volunteer-notice-1',
    title: 'A new grocery assistance request is available',
    message:
      'A new request near your area may be a good fit for your availability.',
    createdAt: '2026-11-27T09:30:00',
    read: false,
    type: 'request',
    requestId: 'CB-2001',
  },
  {
    id: 'volunteer-notice-2',
    title: 'Your accepted task is scheduled for tomorrow',
    message: 'Your grocery assistance task is scheduled for tomorrow morning.',
    createdAt: '2026-11-26T16:15:00',
    read: false,
    type: 'schedule',
    requestId: 'CB-2013',
  },
  {
    id: 'volunteer-notice-3',
    title: 'Your task status has been updated',
    message: 'A transportation task is now marked as In Progress.',
    createdAt: '2026-11-26T10:00:00',
    read: true,
    type: 'progress',
    requestId: 'CB-2014',
  },
  {
    id: 'volunteer-notice-4',
    title: 'Thank you for completing an assistance request',
    message: 'Your recent community support has been added to your activity.',
    createdAt: '2026-11-18T18:00:00',
    read: true,
    type: 'completed',
    requestId: 'CB-2015',
  },
]
