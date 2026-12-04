import {
  HeartHandshake,
  Mail,
  MessageCircle,
  Phone,
  ShieldQuestion,
} from 'lucide-react'

export const contactInformation = [
  {
    title: 'Email Support',
    description: 'No public support email address is currently listed.',
    icon: Mail,
  },
  {
    title: 'Phone Support',
    description: 'No public support phone number is currently listed.',
    icon: Phone,
  },
  {
    title: 'General Inquiries',
    description:
      'The form below is a frontend demo and does not deliver messages.',
    icon: MessageCircle,
    to: '#contact-form',
    action: 'View demo form',
  },
  {
    title: 'Community Assistance',
    description:
      'Explore the assistance categories currently shown in CareBridge.',
    icon: HeartHandshake,
    to: '/services',
    action: 'Explore services',
  },
]

export const contactReasons = [
  {
    title: 'Explore Assistance',
    description:
      'Review the practical assistance categories shown in the current demo.',
    icon: ShieldQuestion,
    to: '/services',
    action: 'View services',
  },
  {
    title: 'Understand the Request Flow',
    description:
      'See how a request moves through the user-side demo experience.',
    icon: MessageCircle,
    to: '/how-it-works#requesting-help',
    action: 'How it works',
  },
  {
    title: 'Learn About Volunteering',
    description:
      'Explore the volunteer flow and demo task status options.',
    icon: HeartHandshake,
    to: '/how-it-works#volunteering',
    action: 'Volunteer journey',
  },
]

export const contactFrequentlyAskedQuestions = [
  {
    question: 'How can I request assistance?',
    answer:
      'Use the Request Help option and choose the user registration path. This frontend demo does not create an account or send a request to a service; submitted demo requests stay in memory for the current session.',
  },
  {
    question: 'How can I become a volunteer?',
    answer:
      'Choose Become a Volunteer to open the volunteer registration form. It is demo-only and does not create a saved account or connect you with real tasks.',
  },
  {
    question: 'What types of assistance does CareBridge provide?',
    answer:
      'The interface lists grocery assistance, transportation, medicine pickup, daily-life assistance, elderly support, and other community help. The demo does not guarantee local volunteer availability.',
  },
  {
    question: 'How can I report a problem?',
    answer:
      'There is no connected in-app reporting channel in this demo, and the Contact form does not send or store submissions. For urgent safety concerns, contact appropriate local services.',
  },
  {
    question: 'How can I contact CareBridge for general questions?',
    answer:
      'No public support email or phone number is listed. The Contact form can be used to preview field validation, but messages are not delivered or saved.',
  },
]

export const contactInquiryTypes = [
  'General Inquiry',
  'Request Assistance',
  'Volunteer Inquiry',
  'Technical Support',
  'Other',
]
