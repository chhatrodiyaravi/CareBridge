import {
  Check,
  ClipboardList,
  Clock3,
  HandHeart,
  HeartHandshake,
  MessageCircle,
  Search,
  ShieldCheck,
  UserPlus,
  UsersRound,
} from 'lucide-react'
import { imageAssets } from './imageAssets.js'

export const userJourneys = [
  {
    title: 'I Need Help',
    description:
      'Explore the user request flow for practical, everyday assistance. This frontend demo does not send requests to a service.',
    icon: HandHeart,
    action: 'Request Assistance',
    to: '/auth/request-help',
    tone: 'requester',
    features: [
      'Open the user registration path.',
      'Explore the user dashboard in demo mode.',
      'Submit a request kept in the current session.',
      'View sample request statuses.',
    ],
  },
  {
    title: 'I Want to Help',
    description:
      'Explore the volunteer flow using demo requests. No real tasks are assigned.',
    icon: HeartHandshake,
    action: 'Become a Volunteer',
    to: '/auth/register?role=volunteer',
    tone: 'volunteer',
    features: [
      'Open the volunteer registration path.',
      'Browse available demo requests.',
      'Accept a suitable demo task.',
      'Update task progress in the demo.',
    ],
  },
]

export const overviewSteps = [
  {
    number: '01',
    title: 'Choose an Account Type',
    description:
      'Select the user or volunteer registration path. Sign-ups are demo-only.',
    icon: UserPlus,
  },
  {
    number: '02',
    title: 'Request or Offer Help',
    description:
      'Users can submit a request; volunteers can explore available demo requests.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Connect and Coordinate',
    description:
      'After acceptance, people can coordinate details outside this demo; built-in messaging is not available.',
    icon: MessageCircle,
  },
  {
    number: '04',
    title: 'Complete the Assistance',
    description:
      'Volunteers can update task status in the demo; changes are not saved to a backend.',
    icon: Check,
  },
]

export const requestSteps = [
  {
    number: '01',
    title: 'Register as a User',
    description:
      'Choose the user registration option. The current form does not create or save an account.',
    icon: UserPlus,
  },
  {
    number: '02',
    title: 'Log In to the Demo',
    description:
      'Select the user role to open the demo dashboard; credentials are not verified.',
    icon: UsersRound,
  },
  {
    number: '03',
    title: 'Submit Your Request',
    description:
      'Choose a category and provide practical details, preferred timing and location. The request stays in memory for this session.',
    icon: ClipboardList,
  },
  {
    number: '04',
    title: 'Review Status and Coordinate',
    description:
      'Review the in-memory status, then coordinate outside the demo if you have a way to contact each other.',
    icon: MessageCircle,
  },
  {
    number: '05',
    title: 'Receive Assistance',
    description:
      'After agreeing on the practical details, the volunteer can mark the task complete in the demo.',
    icon: HandHeart,
  },
]

export const volunteerSteps = [
  {
    number: '01',
    title: 'Register as a Volunteer',
    description:
      'Choose the volunteer registration option. The demo form does not create or save an account.',
    icon: UserPlus,
  },
  {
    number: '02',
    title: 'Log In to the Demo',
    description:
      'Select the volunteer role to open the demo dashboard; credentials are not verified.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Explore Requests',
    description:
      'Browse the available demo requests and review their practical details.',
    icon: Search,
  },
  {
    number: '04',
    title: 'Accept a Task',
    description: 'Accept a demo request that fits your availability and ability.',
    icon: Check,
  },
  {
    number: '05',
    title: 'Complete the Assistance',
    description:
      'Provide the agreed assistance and update its status in the demo; changes are not persisted.',
    icon: HeartHandshake,
  },
]

export const assistanceExamples = [
  {
    title: 'Grocery pickup',
    description:
      'A request can describe essential groceries to collect and the preferred timing.',
    image: imageAssets.howItWorks.examples.groceries,
    imageAlt: 'A woman using her phone to find nearby community support',
  },
  {
    title: 'Necessary transportation',
    description:
      'People can ask about practical local travel needs, subject to volunteer availability.',
    image: imageAssets.howItWorks.examples.transportation,
    imageAlt: 'Community support for local transportation and errands',
  },
  {
    title: 'Everyday errands',
    description:
      'A clear request can explain a small practical task that would make the day easier.',
    image: imageAssets.howItWorks.examples.dailyAssistance,
    imageAlt: 'A woman requesting help through a community support service',
  },
]

export const requestStatuses = [
  {
    title: 'Pending',
    description: 'A request has been submitted and is waiting for a response.',
    icon: Clock3,
    variant: 'neutral',
  },
  {
    title: 'Accepted',
    description: 'A volunteer has agreed to help with the request.',
    icon: HandHeart,
    variant: 'primary',
  },
  {
    title: 'In Progress',
    description: 'The requester and volunteer are coordinating the support.',
    icon: MessageCircle,
    variant: 'warning',
  },
  {
    title: 'Completed',
    description: 'The requested assistance has been provided.',
    icon: Check,
    variant: 'success',
  },
]

export const safetyGuidelines = [
  {
    title: 'Share accurate request details',
    description: 'Provide clear and honest information about the help needed.',
    icon: ClipboardList,
  },
  {
    title: 'Set clear expectations',
    description:
      'Discuss task details, timing and boundaries clearly and respectfully.',
    icon: MessageCircle,
  },
  {
    title: 'Choose tasks responsibly',
    description: 'Volunteers should accept only tasks they can complete.',
    icon: Check,
  },
  {
    title: 'Respect privacy and boundaries',
    description: 'Share only necessary information and respect personal limits.',
    icon: ShieldCheck,
  },
  {
    title: 'Keep credentials private',
    description: 'Never share account passwords or sensitive information.',
    icon: ShieldCheck,
  },
]

export const frequentlyAskedQuestions = [
  {
    question: 'What is CareBridge?',
    answer:
      'CareBridge is a community assistance platform designed to connect people who need practical, everyday help with volunteers willing to offer support. This frontend is a demo: account registration and requests are not connected to a backend. It is not an emergency-response or medical-treatment service.',
  },
  {
    question: 'Who can request assistance?',
    answer:
      'The demo provides a user registration and request flow for practical assistance. Registration does not create a saved account, and a submitted request stays in memory for the current session rather than reaching a service.',
  },
  {
    question: 'How can I become a volunteer?',
    answer:
      'Choose the volunteer registration option and complete the demo form. The form does not create a saved account, verify identity, or connect you with real tasks.',
  },
  {
    question: 'What types of assistance can I request?',
    answer:
      'The interface lists grocery assistance, transportation, medicine pickup, daily-life assistance, elderly support, and other community help. This does not guarantee a volunteer is available for a particular request.',
  },
  {
    question: 'Can I track my assistance request?',
    answer:
      'The demo includes request-status views, but it does not provide live tracking. New request updates are held in memory and are not saved to a backend.',
  },
  {
    question: 'Is CareBridge free to use?',
    answer:
      'A fee policy is not confirmed in the application, and this demo does not process payments. Do not assume a live service is free; check its published terms.',
  },
  {
    question: 'How can I contact the CareBridge team?',
    answer:
      'Public phone and email details are not currently listed. The Contact page form is a frontend demo and does not send or store messages, so it is not a connected support channel.',
  },
]
