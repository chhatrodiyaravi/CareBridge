import {
  Check,
  ClipboardList,
  Clock3,
  HandHeart,
  HeartHandshake,
  ListChecks,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBasket,
  UserPlus,
  UsersRound,
} from 'lucide-react'

export const userJourneys = [
  {
    title: 'I Need Help',
    description:
      'Get connected with a volunteer who can support your everyday needs.',
    icon: HandHeart,
    action: 'Request Assistance',
    to: '/auth/request-help',
    tone: 'requester',
    features: [
      'Create an account.',
      'Browse assistance categories.',
      'Submit an assistance request.',
      'Receive volunteer responses.',
      'Track request progress.',
    ],
  },
  {
    title: 'I Want to Help',
    description:
      'Use your time and skills to support people in your community.',
    icon: HeartHandshake,
    action: 'Become a Volunteer',
    to: '/auth/register?role=volunteer',
    tone: 'volunteer',
    features: [
      'Create a volunteer account.',
      'Complete your volunteer profile.',
      'Browse available requests.',
      'Accept suitable assistance tasks.',
      'Update task progress.',
    ],
  },
]

export const requestSteps = [
  {
    number: '01',
    title: 'Create Your Account',
    description: 'Register as someone requesting assistance.',
    icon: UserPlus,
  },
  {
    number: '02',
    title: 'Choose Assistance',
    description:
      'Select grocery pickup, transportation, medicine pickup or another available category.',
    icon: ShoppingBasket,
  },
  {
    number: '03',
    title: 'Submit Your Request',
    description:
      'Provide a description, preferred date and other necessary information.',
    icon: ClipboardList,
  },
  {
    number: '04',
    title: 'Connect With a Volunteer',
    description:
      'An available volunteer can review and accept your request.',
    icon: UsersRound,
  },
  {
    number: '05',
    title: 'Receive Assistance',
    description:
      'Coordinate with the volunteer and receive the requested support.',
    icon: HandHeart,
  },
]

export const volunteerSteps = [
  {
    number: '01',
    title: 'Join CareBridge',
    description: 'Register using the volunteer role.',
    icon: UserPlus,
  },
  {
    number: '02',
    title: 'Complete Your Profile',
    description: 'Add basic profile details and assistance preferences.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Explore Requests',
    description: 'Browse assistance requests available in your community.',
    icon: Search,
  },
  {
    number: '04',
    title: 'Accept a Task',
    description:
      'Choose a request that matches your availability and ability.',
    icon: Check,
  },
  {
    number: '05',
    title: 'Complete the Assistance',
    description:
      'Coordinate with the requester, provide help and update the task status.',
    icon: HeartHandshake,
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
    title: 'Choose tasks responsibly',
    description: 'Volunteers should accept only tasks they can complete.',
    icon: Check,
  },
  {
    title: 'Communicate respectfully',
    description: 'Treat requesters and volunteers with consideration.',
    icon: MessageCircle,
  },
  {
    title: 'Protect personal information',
    description: 'Share only the details needed to coordinate assistance.',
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
      'CareBridge is a community assistance platform designed to connect people who need practical, everyday help with volunteers willing to offer support. It is not an emergency-response or medical-treatment service.',
  },
  {
    question: 'Who can request assistance?',
    answer:
      'People looking for practical, non-emergency support may be able to request help. Service availability, eligibility and supported locations will depend on the platform’s final policies and local volunteer availability.',
  },
  {
    question: 'How can I become a volunteer?',
    answer:
      'Choose the volunteer registration option and provide the requested profile and assistance-preference details. The exact registration and verification process will follow the platform’s published policies.',
  },
  {
    question: 'Is there a fee to request assistance?',
    answer:
      'Fee policies have not been confirmed. Please check the platform’s published terms before submitting a request; this page does not promise that assistance is free.',
  },
  {
    question: 'Can I choose which tasks to accept?',
    answer:
      'Volunteers should accept only tasks that fit their availability and ability. The final task selection workflow may depend on the platform’s policies and local availability.',
  },
  {
    question: 'What happens after a request is completed?',
    answer:
      'The request can be treated as complete once the agreed practical assistance has been provided. Any follow-up, confirmation or feedback process will depend on the platform’s eventual workflow.',
  },
  {
    question: 'Can I cancel an assistance request?',
    answer:
      'Cancellation rules and controls have not been confirmed yet. If plans change, communicate promptly with the volunteer and follow the platform’s published cancellation policy when available.',
  },
]
