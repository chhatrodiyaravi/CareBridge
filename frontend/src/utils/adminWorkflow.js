const requestTransitions = {
  Pending: ['Accepted', 'Cancelled'],
  Accepted: ['In Progress', 'Cancelled'],
  'In Progress': ['Completed', 'Cancelled'],
  Completed: [],
  Cancelled: [],
}

const reportTransitions = {
  Open: ['Under Review', 'Resolved'],
  'Under Review': ['Open', 'Resolved'],
  Resolved: [],
}

export function getRequestTransitions(status) {
  return requestTransitions[status] ?? []
}

export function canTransitionRequest(status, nextStatus) {
  return getRequestTransitions(status).includes(nextStatus)
}

export function getReportTransitions(status) {
  return reportTransitions[status] ?? []
}

export function canTransitionReport(status, nextStatus) {
  return getReportTransitions(status).includes(nextStatus)
}
