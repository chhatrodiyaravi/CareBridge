import { services } from '../servicesPageData.js'

export const userServiceCategories = services.map((service) => ({
  ...service,
  title:
    service.requestCategory === 'transportation'
      ? 'Transportation'
      : service.requestCategory === 'daily-life'
        ? 'Daily-Life Assistance'
        : service.title,
}))
