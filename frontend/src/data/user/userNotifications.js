export const userNotifications = [
  {
    id: 'notice-1001',
    title: 'Request submitted',
    message: 'Your grocery assistance request has been submitted.',
    createdAt: '2026-11-20T09:30:00',
    read: false,
    requestId: 'CB-1001',
    type: 'request',
  },
  {
    id: 'notice-1002',
    title: 'Volunteer response',
    message: 'A volunteer accepted your transportation request.',
    createdAt: '2026-11-19T13:15:00',
    read: false,
    requestId: 'CB-1002',
    type: 'accepted',
  },
  {
    id: 'notice-1003',
    title: 'Request completed',
    message: 'Your medicine pickup request has been completed.',
    createdAt: '2026-11-17T16:45:00',
    read: true,
    requestId: 'CB-1003',
    type: 'completed',
  },
  {
    id: 'notice-1004',
    title: 'Welcome to CareBridge',
    message:
      'This demo dashboard shows how community assistance could be organized.',
    createdAt: '2026-11-01T10:00:00',
    read: true,
    requestId: null,
    type: 'welcome',
  },
]
