import {
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldQuestion,
} from 'lucide-react'

export const contactInformation = [
  {
    title: 'Email Support',
    value: 'support@carebridge.example',
    description: 'Send us your questions and general inquiries.',
    icon: Mail,
  },
  {
    title: 'Phone Support',
    value: '+91 XXXXX XXXXX',
    description: 'Contact information will be updated later.',
    icon: Phone,
  },
  {
    title: 'Office Location',
    value: 'Location details coming soon.',
    description: 'Our office information will be provided later.',
    icon: MapPin,
  },
]

export const contactReasons = [
  {
    title: 'Questions About Assistance',
    description:
      'Ask about the kinds of practical, everyday support CareBridge is designed to connect.',
    icon: ShieldQuestion,
  },
  {
    title: 'Volunteer Support',
    description:
      'Get guidance about volunteering and supporting your local community.',
    icon: HeartHandshake,
  },
  {
    title: 'Suggestions and Feedback',
    description:
      'Share an idea or let us know how the CareBridge experience could improve.',
    icon: MessageCircle,
  },
]

export const contactFrequentlyAskedQuestions = [
  {
    question: 'How can I request assistance?',
    answer:
      'CareBridge is intended to connect people with practical, non-emergency support. Visit the Services page to learn about assistance categories. Request availability and the process may depend on platform policies and local volunteer availability.',
  },
  {
    question: 'How can I become a volunteer?',
    answer:
      'CareBridge is designed to welcome people who want to support their communities. Volunteer registration and participation details will depend on the platform’s published policies and availability.',
  },
  {
    question: 'How do I report a problem?',
    answer:
      'You can choose Technical Support in the contact form and describe the issue without including passwords or sensitive information. This form is a frontend demo and does not send or store submissions yet.',
  },
  {
    question: 'How can I share feedback?',
    answer:
      'Choose Feedback in the subject list and tell us what you think. The current form is for demonstration only; feedback will not be delivered or saved until backend or email integration is added.',
  },
]

export const contactSubjectOptions = [
  'General Inquiry',
  'Request Assistance',
  'Volunteer Inquiry',
  'Technical Support',
  'Feedback',
  'Other',
]
