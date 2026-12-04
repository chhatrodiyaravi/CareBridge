import {
  CarFront,
  HandHeart,
  Pill,
  ShoppingBasket,
} from 'lucide-react'

export const impactStats = [
  { value: '500+', label: 'Community members' },
  { value: '150+', label: 'Active volunteers' },
  { value: '300+', label: 'Tasks completed' },
  { value: '20+', label: 'Communities supported' },
]

export const assistanceCategories = [
  {
    id: 'grocery-assistance',
    title: 'Grocery Assistance',
    description:
      'Get help picking up everyday essentials when a store trip is difficult.',
    icon: ShoppingBasket,
    requestCategory: 'groceries',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    description:
      'Find a friendly ride to an appointment, errand, or essential destination.',
    icon: CarFront,
    requestCategory: 'transportation',
  },
  {
    id: 'medicine-pickup',
    title: 'Medicine Pickup',
    description:
      'Ask a nearby volunteer to collect prescriptions and bring them to you.',
    icon: Pill,
    requestCategory: 'medicine',
  },
  {
    id: 'daily-life-support',
    title: 'Daily-Life Support',
    description:
      'Get a hand with small errands and practical tasks around your day.',
    icon: HandHeart,
    requestCategory: 'daily-life',
  },
]

export const howItWorksSteps = [
  {
    number: '01',
    title: 'Request Assistance',
    description: 'Describe what you need and when you need a helping hand.',
  },
  {
    number: '02',
    title: 'Find a Volunteer',
    description:
      'Connect with someone nearby who is willing and available to help.',
  },
  {
    number: '03',
    title: 'Volunteer Accepts',
    description:
      'A volunteer accepts the request and coordinates the next steps.',
  },
  {
    number: '04',
    title: 'Assistance Completed',
    description:
      'Receive practical support and close the loop on the request.',
  },
]

export const sampleTestimonials = [
  {
    name: 'Maya Bennett',
    quote:
      'A neighbor picked up a few groceries when I could not get out. It made a busy week feel much easier.',
  },
  {
    name: 'Jordan Ellis',
    quote:
      'Offering a ride was a small thing for me, but it helped someone make an important appointment.',
  },
  {
    name: 'Sam Rivera',
    quote:
      'It feels good to know there are people close by who are ready to lend a hand.',
  },
]
