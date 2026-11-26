import {
  CarFront,
  HandHeart,
  HeartHandshake,
  Pill,
  ShoppingBasket,
  Users,
} from 'lucide-react'

export const services = [
  {
    id: 'grocery-assistance',
    title: 'Grocery Assistance',
    description:
      'Get help with grocery shopping and essential household purchases.',
    requestCategory: 'groceries',
    icon: ShoppingBasket,
  },
  {
    id: 'transportation',
    title: 'Transportation Assistance',
    description:
      'Find support for essential local travel and appointments.',
    requestCategory: 'transportation',
    icon: CarFront,
  },
  {
    id: 'medicine-pickup',
    title: 'Medicine Pickup',
    description:
      'Get help collecting essential medicines from nearby pharmacies.',
    requestCategory: 'medicine',
    icon: Pill,
  },
  {
    id: 'daily-life-support',
    title: 'Daily-Life Assistance',
    description:
      'Receive support with simple everyday activities and errands.',
    requestCategory: 'daily-life',
    icon: HandHeart,
  },
  {
    id: 'elderly-support',
    title: 'Elderly Support',
    description:
      'Offer friendly assistance to elderly community members with everyday needs.',
    requestCategory: 'elderly-support',
    icon: HeartHandshake,
  },
  {
    id: 'other-community-help',
    title: 'Other Community Help',
    description:
      'Request other practical assistance that can make everyday life easier.',
    requestCategory: 'other',
    icon: Users,
  },
]

export const serviceSteps = [
  {
    number: '01',
    title: 'Choose a Service',
    description: 'Select the type of assistance you need.',
  },
  {
    number: '02',
    title: 'Submit a Request',
    description: 'Provide the necessary details about your request.',
  },
  {
    number: '03',
    title: 'Connect With a Volunteer',
    description:
      'A suitable volunteer can accept and help with your request.',
  },
]

export const serviceAudiences = [
  {
    title: 'For People Requesting Help',
    description:
      'Share what would make your day a little easier and connect with nearby support.',
    icon: HandHeart,
    action: 'Request Help',
    to: '/auth/request-help',
    items: [
      'Request everyday assistance.',
      'Explain what support is needed.',
      'Track request progress.',
      'Connect with available volunteers.',
    ],
  },
  {
    title: 'For Volunteers',
    description:
      'Offer your time and practical skills to support people in your community.',
    icon: HeartHandshake,
    action: 'Become a Volunteer',
    to: '/auth/register?role=volunteer',
    items: [
      'Discover assistance requests.',
      'Choose tasks based on availability.',
      'Accept and manage assigned tasks.',
      'Support people in the community.',
    ],
  },
]

export const serviceGuidelines = [
  'Requests should describe genuine practical assistance needs.',
  'Volunteers should accept only tasks they can reasonably complete.',
  'Users and volunteers should communicate respectfully.',
  'Personal information should be shared carefully.',
]
