import ServiceRequest from '../models/ServiceRequest.js'

const requestStatuses = [
  'pending',
  'accepted',
  'in_progress',
  'completed',
  'cancelled',
  'rejected',
]

export async function getRequestStatusCounts(filter = {}) {
  const [result] = await ServiceRequest.aggregate([
    { $match: filter },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        ...Object.fromEntries(
          requestStatuses.map((status) => [
            status,
            {
              $sum: {
                $cond: [{ $eq: ['$status', status] }, 1, 0],
              },
            },
          ]),
        ),
      },
    },
  ])

  return {
    total: result?.total || 0,
    ...Object.fromEntries(
      requestStatuses.map((status) => [status, result?.[status] || 0]),
    ),
  }
}
