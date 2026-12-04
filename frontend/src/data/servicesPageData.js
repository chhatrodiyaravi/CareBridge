import {
  CarFront,
  CheckCircle2,
  ClipboardList,
  HandHeart,
  HeartHandshake,
  MessageCircle,
  Pill,
  Search,
  ShoppingBasket,
  Users,
} from 'lucide-react'
import { imageAssets } from './imageAssets.js'

export const services = [
  {
    id: 'grocery-assistance',
    title: 'Grocery Assistance',
    description:
      'Get help with grocery shopping and essential household purchases.',
    requestCategory: 'groceries',
    icon: ShoppingBasket,
    image: imageAssets.services.categories.groceries,
    imageAlt: 'Volunteers passing boxes of food supplies to community members',
  },
  {
    id: 'transportation',
    title: 'Transportation Assistance',
    description:
      'Find support for essential local travel and appointments.',
    requestCategory: 'transportation',
    icon: CarFront,
    image: imageAssets.services.categories.transportation,
    imageAlt: 'Older adults walking together outdoors',
  },
  {
    id: 'medicine-pickup',
    title: 'Medicine Pickup',
    description:
      'Get help collecting essential medicines from nearby pharmacies.',
    requestCategory: 'medicine',
    icon: Pill,
    image: imageAssets.services.categories.medicine,
    imageAlt: 'Healthcare professional using a phone beside a stethoscope',
  },
  {
    id: 'daily-life-support',
    title: 'Daily-Life Assistance',
    description:
      'Receive support with simple everyday activities and errands.',
    requestCategory: 'daily-life',
    icon: HandHeart,
    image: imageAssets.services.categories.dailyAssistance,
    imageAlt: 'A person cleaning a window as part of everyday home upkeep',
  },
  {
    id: 'elderly-support',
    title: 'Elderly Support',
    description:
      'Offer friendly assistance to elderly community members with everyday needs.',
    requestCategory: 'elderly-support',
    icon: HeartHandshake,
    image: imageAssets.services.categories.elderlySupport,
    imageAlt: 'An older adult receiving a vaccination from a healthcare worker',
  },
  {
    id: 'other-community-help',
    title: 'Other Community Help',
    description:
      'Request other practical assistance that can make everyday life easier.',
    requestCategory: 'other',
    icon: Users,
    image: imageAssets.services.categories.other,
    imageAlt: 'Community volunteers joining hands before a group activity',
  },
]

export const serviceSteps = [
  {
    number: '01',
    title: 'Request Help',
    description:
      'Choose a category and share the practical assistance you need.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Find a Volunteer',
    description:
      'A volunteer can review your request and accept it if they can help.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Get Connected',
    description:
      'After acceptance, coordinate the practical details of the assistance.',
    icon: MessageCircle,
  },
  {
    number: '04',
    title: 'Complete the Help',
    description:
      'The volunteer provides the agreed support and marks the task complete.',
    icon: CheckCircle2,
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
