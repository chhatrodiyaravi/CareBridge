import {
  CheckCircle2,
  ClipboardList,
  HandHeart,
  HeartHandshake,
  MessageCircle,
  Search,
} from 'lucide-react'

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
