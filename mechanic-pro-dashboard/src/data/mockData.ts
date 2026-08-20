import { 
  ServiceJob, 
  MaintenanceIssue, 
  Conversation, 
  AlertNotification, 
  ServiceHistoryItem 
} from '../types';

export const PRO_PROFILE = {
  name: 'Mahipal',
  role: 'Service Pro',
  title: 'Lead Mobile Mechanic & Operations Specialist',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTGGcPo_ysy3WdMlGebmEEO2Zx1FDiHw5J7roxosWbAUvV3n9NJ1ZhqTjPvoP6rr7ALUIF617mSTakC_E0PWmFJA0wGQsuAiuMRLC-qCEQqF0MCudNFATYvUQg2UYgM4VfILb4fA6hzev05FKri-RL-qiLBJJBYq-I_40OYAZ_0HVv6BQsLfjNDJWoCsN5_B-7mHJAx4qWMux8m5LvU5wNUYFzCdXmYRhCty23YNA4NLFVmBSwrbJz',
  rating: 4.8,
  reviewsCount: 312,
  completedJobsCount: 428,
  onlineStatus: 'Online' as const,
  location: 'Connaught Place / New Delhi',
  serviceRadiusKm: 15,
  phone: '+91 98765 43210',
  email: 'mmahipalsingh717@gmail.com',
  badge: 'Certified Fleet & Bike Pro',
  experience: '8+ Years Exp',
  specialties: ['Bike Overhaul', 'Engine Tuning', 'Electrical Diagnostics', 'Brake Systems', 'HVAC / Property Maintenance'],
  todayStats: {
    requests: 12,
    activeJobs: 2,
    completedJobs: 8,
    earningsToday: 4850,
    ratingToday: 4.8,
  },
  monthlyStats: {
    earnings: 96500,
    completedJobs: 87,
    targetJobs: 100,
  }
};

export const INITIAL_ACTIVE_JOB: ServiceJob = {
  id: 'job-1',
  jobCode: 'JOB-8942-XQ',
  customer: {
    name: 'Rahul Sharma',
    phone: '+91 98112 34567',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP_0EJdc-YCGnVouTQexXyPrDpiVaSmEcCbufqIi58aJn-yiPHY3SXyAU6n4Aj4A33qWCTdwgORfN1XSm2hqYe_HH9RTXj2eXEzMWZIovTJD_9HZeEVNMhfs9Xt_bUxekfnYS5OH3gm_hsbE--mJYxkFJoQR-0wdlEPe75AxAN9RFg6Vj98T_pOXnRcT0p6_aInUbTmIVPGcBUzHuuJuqnhXwoeQK6hSfMc21QDverxUfsQQgSrmcY',
    rating: 4.9,
    initials: 'RS'
  },
  serviceType: 'Bike Repair',
  vehicleModel: 'Bajaj Pulsar 220F (Black)',
  issue: 'Engine not starting',
  priority: 'High',
  location: {
    address: 'Near Jantar Mantar, Sansad Marg',
    area: 'Connaught Place, New Delhi',
    distance: '2.4 km away',
    eta: '12 Mins',
    lat: 28.6271,
    lng: 77.2166
  },
  status: 'On The Way',
  statusTimes: {
    requested: '10:42 AM',
    searching: '10:43 AM',
    accepted: '10:45 AM',
    onTheWay: '10:48 AM',
  },
  estimate: {
    amount: 1850,
    description: 'Timing Chain + Spark Plug Replacement & Labor',
    estTime: '2 hours',
    status: 'pending'
  },
  actualCost: 1850,
  notes: 'Customer noticed sudden clicking noise before engine stalled. Needs spark plug & ignition check.',
  checklist: [
    { id: 'c1', task: 'Check battery voltage & terminals', done: true },
    { id: 'c2', task: 'Inspect spark plug & ignition coil', done: false },
    { id: 'c3', task: 'Check fuel injector & filter flow', done: false },
    { id: 'c4', task: 'Inspect timing chain tensioner', done: false },
    { id: 'c5', task: 'Test start and idle RPM tune', done: false },
  ]
};

export const INITIAL_NEARBY_REQUESTS: ServiceJob[] = [
  {
    id: 'job-1',
    jobCode: 'JOB-8942-XQ',
    customer: {
      name: 'Rahul Sharma',
      phone: '+91 98112 34567',
      rating: 4.9,
      initials: 'RS'
    },
    serviceType: 'Bike Repair',
    vehicleModel: 'Bajaj Pulsar 220',
    issue: 'Engine not starting',
    priority: 'High',
    location: {
      address: 'Sansad Marg, CP',
      area: 'New Delhi',
      distance: '2.4 km',
      eta: '8 min away',
      lat: 28.6271,
      lng: 77.2166
    },
    status: 'On The Way',
    statusTimes: {
      requested: '10:42 AM',
      accepted: '10:45 AM'
    },
    estimate: {
      amount: 1850,
      description: 'Timing Chain + Labor',
      estTime: '2 hours'
    }
  },
  {
    id: 'job-2',
    jobCode: 'JOB-8943-PT',
    customer: {
      name: 'Amit Patel',
      phone: '+91 98223 45678',
      rating: 4.7,
      initials: 'AP'
    },
    serviceType: 'Car Repair',
    vehicleModel: 'Hyundai i20 Petrol',
    issue: 'Flat Tire',
    priority: 'Standard',
    location: {
      address: 'Barakhamba Road',
      area: 'Central Delhi',
      distance: '3.1 km',
      eta: '12 min away',
      lat: 28.6315,
      lng: 77.2272
    },
    status: 'Requested',
    statusTimes: {
      requested: '10:50 AM'
    },
    estimate: {
      amount: 650,
      description: 'Tubeless Puncture Repair + Pressure Check',
      estTime: '30 mins'
    }
  },
  {
    id: 'job-3',
    jobCode: 'JOB-8944-VS',
    customer: {
      name: 'Vikram Singh',
      phone: '+91 98334 56789',
      rating: 5.0,
      initials: 'VS'
    },
    serviceType: 'Bike Repair',
    vehicleModel: 'Royal Enfield Classic 350',
    issue: 'Brake lever jammed & oil change',
    priority: 'High',
    location: {
      address: 'Karol Bagh Market',
      area: 'West Delhi',
      distance: '4.2 km',
      eta: '16 min away',
      lat: 28.6517,
      lng: 77.1906
    },
    status: 'Requested',
    statusTimes: {
      requested: '10:35 AM'
    },
    estimate: {
      amount: 2400,
      description: 'Motul Synthetic Oil + Front Disc Brake Bleed',
      estTime: '1.5 hours'
    }
  },
  {
    id: 'job-4',
    jobCode: 'JOB-8945-ND',
    customer: {
      name: 'Neha Roy',
      phone: '+91 98445 67890',
      rating: 4.8,
      initials: 'NR'
    },
    serviceType: 'Car Repair',
    vehicleModel: 'Maruti Suzuki Swift',
    issue: 'Battery dead / Jumpstart needed',
    priority: 'Standard',
    location: {
      address: 'Lajpat Nagar IV',
      area: 'South Delhi',
      distance: '5.8 km',
      eta: '20 min away',
      lat: 28.5700,
      lng: 77.2400
    },
    status: 'Requested',
    statusTimes: {
      requested: '10:15 AM'
    },
    estimate: {
      amount: 800,
      description: 'Jumpstart + Alternator health diagnosis',
      estTime: '40 mins'
    }
  }
];

export const INITIAL_MAINTENANCE_ISSUES: MaintenanceIssue[] = [
  {
    id: 'iss-1',
    code: 'ISS-1024',
    title: 'Air Conditioner Not Working',
    property: 'Sunrise Residency',
    unit: 'Unit 4B',
    priority: 'High',
    status: 'In Progress',
    assignedTo: 'Mahipal',
    assignedAvatar: PRO_PROFILE.avatar,
    reportedDate: 'Today',
    reportedTime: '10:15 AM',
    description: 'AC blowing room temperature air. Loud rattling compressor noise reported.'
  },
  {
    id: 'iss-2',
    code: 'ISS-1025',
    title: 'Leaking Kitchen Sink',
    property: '240 West Avenue',
    unit: 'Unit 12',
    priority: 'Medium',
    status: 'Open',
    reportedDate: 'Today',
    reportedTime: '09:30 AM',
    description: 'Under-sink pipe junction is dripping water onto the wooden cabinet base.'
  },
  {
    id: 'iss-3',
    code: 'ISS-1023',
    title: 'Water leakage in kitchen sink',
    property: 'Green Heights',
    unit: 'Block C - 302',
    priority: 'Medium',
    status: 'Assigned',
    assignedTo: 'Tech B',
    reportedDate: 'Today',
    reportedTime: '08:45 AM',
    description: 'Main faucet mixer tap loose and leaking under high water pressure.'
  },
  {
    id: 'iss-4',
    code: 'ISS-1022',
    title: 'Broken main door lock',
    property: 'City View Apartments',
    unit: 'Flat 108',
    priority: 'High',
    status: 'Open',
    reportedDate: 'Yesterday',
    reportedTime: '07:20 PM',
    description: 'Key cylinder stuck in deadlock position. Tenant unable to latch smoothly.'
  },
  {
    id: 'iss-5',
    code: 'ISS-1021',
    title: 'Replace Hallway Lightbulb',
    property: '101 Azure Heights',
    unit: 'Main Lobby',
    priority: 'Low',
    status: 'Resolved',
    assignedTo: 'Mahipal',
    assignedAvatar: PRO_PROFILE.avatar,
    reportedDate: 'Oct 23',
    reportedTime: '02:00 PM',
    description: 'LED ceiling fixture replaced with new 18W warm white panel.'
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'chat-1',
    partnerName: 'Rahul Sharma',
    partnerRole: 'Client • Job #RK-4921',
    partnerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP_0EJdc-YCGnVouTQexXyPrDpiVaSmEcCbufqIi58aJn-yiPHY3SXyAU6n4Aj4A33qWCTdwgORfN1XSm2hqYe_HH9RTXj2eXEzMWZIovTJD_9HZeEVNMhfs9Xt_bUxekfnYS5OH3gm_hsbE--mJYxkFJoQR-0wdlEPe75AxAN9RFg6Vj98T_pOXnRcT0p6_aInUbTmIVPGcBUzHuuJuqnhXwoeQK6hSfMc21QDverxUfsQQgSrmcY',
    online: true,
    jobId: '#JOB-8942-XQ',
    lastMessage: 'Sounds good. What time will it be ready?',
    lastTime: '10:42 AM',
    unreadCount: 2,
    issueCode: '#RK-4921',
    messages: [
      {
        id: 'm1',
        sender: 'partner',
        senderName: 'Rahul Sharma',
        text: 'Hi Mahipal, I dropped off my Bajaj Pulsar earlier. Just wondering if you had a chance to look at the engine noise issue?',
        time: '10:15 AM',
        read: true
      },
      {
        id: 'm2',
        sender: 'user',
        senderName: 'Mahipal',
        text: 'Hello Rahul sir. Yes, I have inspected it. The timing chain is loose and needs replacement. I also noticed the brake pads are worn out.',
        time: '10:30 AM',
        read: true
      },
      {
        id: 'm3',
        sender: 'user',
        senderName: 'Mahipal',
        text: 'Here is the formal cost estimate for the replacement parts and labor:',
        time: '10:32 AM',
        read: true,
        estimateCard: {
          amount: 1850,
          title: 'Timing Chain + Labor',
          estTime: 'Est. time: 2 hours',
          status: 'pending'
        }
      },
      {
        id: 'm4',
        sender: 'partner',
        senderName: 'Rahul Sharma',
        text: 'Sounds good. What time will it be ready?',
        time: '10:42 AM',
        read: false
      }
    ]
  },
  {
    id: 'chat-2',
    partnerName: 'Anita Desai',
    partnerRole: 'Client • Royal Enfield',
    avatarInitials: 'AD',
    avatarBgColor: '#E0E7FF',
    online: false,
    jobId: '#JOB-8918',
    lastMessage: 'Thanks for fixing the brakes, Mahipal ji.',
    lastTime: 'Yesterday',
    unreadCount: 0,
    messages: [
      {
        id: 'm201',
        sender: 'user',
        text: 'Anita ji, your Royal Enfield brake pads and front lever tension have been calibrated. Tested and ready for pickup.',
        time: 'Yesterday 04:30 PM',
        read: true
      },
      {
        id: 'm202',
        sender: 'partner',
        text: 'Thanks for fixing the brakes, Mahipal ji. Bike is running super smooth now!',
        time: 'Yesterday 05:15 PM',
        read: true
      }
    ]
  },
  {
    id: 'chat-3',
    partnerName: 'Tenant A',
    partnerRole: 'Tenant • Issue #ISS-1024',
    partnerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP_0EJdc-YCGnVouTQexXyPrDpiVaSmEcCbufqIi58aJn-yiPHY3SXyAU6n4Aj4A33qWCTdwgORfN1XSm2hqYe_HH9RTXj2eXEzMWZIovTJD_9HZeEVNMhfs9Xt_bUxekfnYS5OH3gm_hsbE--mJYxkFJoQR-0wdlEPe75AxAN9RFg6Vj98T_pOXnRcT0p6_aInUbTmIVPGcBUzHuuJuqnhXwoeQK6hSfMc21QDverxUfsQQgSrmcY',
    online: true,
    jobId: '#ISS-1024',
    lastMessage: 'The AC is still not working',
    lastTime: '10:42 AM',
    unreadCount: 1,
    issueCode: 'ISSUE-#402',
    messages: [
      {
        id: 'm301',
        sender: 'partner',
        text: "The AC is still not working. It's been making a weird noise since yesterday.",
        time: '10:42 AM',
        read: true
      },
      {
        id: 'm302',
        sender: 'user',
        text: "I'm checking the issue now. I'll dispatch a technician shortly.",
        time: '10:45 AM',
        read: true
      }
    ]
  },
  {
    id: 'chat-4',
    partnerName: 'Tech B',
    partnerRole: 'HVAC Specialist',
    partnerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY0sIK5mMQsTXABLSTRxm0SCtwJoXlwGU6gZw1sPpVnP-BqNmDhouOOC6eXm7RdslhbAi0ixWUWYRlypbN_mTnwUHrMDbJbz3-NVbsgoYnj3rTXyTmNcmZS3XKy279iiUvueSWqqdqMMmnmP-04TKwg8s-12RyyLdwyUAVXpKipzWmo39frh7aehSCDnroo9Q44Zjcw3xkiSFSrW9On0D4fD5_GajYZuCqMAEwSM2Vi5CD6sLGjJPt',
    online: true,
    lastMessage: 'Parts ordered, ETA Tuesday.',
    lastTime: 'Yesterday',
    unreadCount: 0,
    issueCode: 'ISSUE-#398',
    messages: [
      {
        id: 'm401',
        sender: 'user',
        text: 'Tech B, did you find the compressor capacitor for Unit 12?',
        time: 'Yesterday 02:10 PM',
        read: true
      },
      {
        id: 'm402',
        sender: 'partner',
        text: 'Parts ordered, ETA Tuesday.',
        time: 'Yesterday 03:00 PM',
        read: true
      }
    ]
  },
  {
    id: 'chat-5',
    partnerName: 'Support Team',
    partnerRole: 'Mechanic Pro Operations',
    online: true,
    lastMessage: 'Your weekly earnings report is ready.',
    lastTime: 'Mon',
    unreadCount: 0,
    messages: [
      {
        id: 'm501',
        sender: 'partner',
        text: 'Your weekly earnings report is ready. Total payout of ₹28,400 has been initiated to your bank account.',
        time: 'Mon 09:00 AM',
        read: true
      }
    ]
  }
];

export const INITIAL_ALERTS: AlertNotification[] = [
  {
    id: 'alt-1',
    title: 'New Repair Request',
    subtitle: 'Honda Shine • 2.5km away',
    time: 'Just now',
    type: 'job',
    icon: 'build_circle',
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    read: false,
    linkTab: 'nearby'
  },
  {
    id: 'alt-2',
    title: 'Job Accepted: Anita Desai',
    subtitle: 'Routine Servicing scheduled.',
    time: '15m ago',
    type: 'accepted',
    icon: 'check_circle',
    iconBg: 'bg-[#10B981]/10',
    iconColor: 'text-[#10B981]',
    read: false,
    linkTab: 'active-job'
  },
  {
    id: 'alt-3',
    title: 'Job Reminder',
    subtitle: 'Vikram Singh • Royal Enfield • 14:00',
    time: '1h ago',
    type: 'reminder',
    icon: 'schedule',
    iconBg: 'bg-[#F59E0B]/10',
    iconColor: 'text-[#F59E0B]',
    read: true,
    linkTab: 'active-job'
  },
  {
    id: 'alt-4',
    title: 'Weekly Payout Processed',
    subtitle: '₹28,400 deposited to HDFC bank account',
    time: '2d ago',
    type: 'payment',
    icon: 'payments',
    iconBg: 'bg-[#10B981]/10',
    iconColor: 'text-[#10B981]',
    read: true,
    linkTab: 'earnings'
  }
];

export const INITIAL_SERVICE_HISTORY: ServiceHistoryItem[] = [
  {
    id: 'hist-1',
    jobId: '#JOB-8921',
    customer: 'Rajiv Kumar',
    service: 'Engine Diagnostics',
    location: 'Andheri West',
    date: 'Today, 10:30 AM',
    status: 'Completed',
    rating: 5,
    earnings: 1250
  },
  {
    id: 'hist-2',
    jobId: '#JOB-8920',
    customer: 'Sneha Patel',
    service: 'Brake Pad Replacement',
    location: 'Bandra East',
    date: 'Today, 08:15 AM',
    status: 'Completed',
    rating: 4.5,
    earnings: 2100
  },
  {
    id: 'hist-3',
    jobId: '#JOB-8919',
    customer: 'Amit Singh',
    service: 'Oil Change & Filter',
    location: 'Powai',
    date: 'Yesterday, 04:00 PM',
    status: 'Pending',
    earnings: 1500
  },
  {
    id: 'hist-4',
    jobId: '#JOB-8918',
    customer: 'Priya Desai',
    service: 'Battery Check',
    location: 'Juhu',
    date: 'Yesterday, 01:30 PM',
    status: 'Completed',
    rating: 5,
    earnings: 800
  },
  {
    id: 'hist-5',
    jobId: '#JOB-8917',
    customer: 'Karan Mehra',
    service: 'Car AC Gas Refill',
    location: 'Santacruz',
    date: 'Oct 22, 11:00 AM',
    status: 'Completed',
    rating: 4.8,
    earnings: 1850
  },
  {
    id: 'hist-6',
    jobId: '#JOB-8916',
    customer: 'Tanvi Sharma',
    service: 'Chain Lubrication & Tuning',
    location: 'Goregaon',
    date: 'Oct 21, 03:45 PM',
    status: 'Completed',
    rating: 5,
    earnings: 650
  },
  {
    id: 'hist-7',
    jobId: '#JOB-8915',
    customer: 'Rohan Gupta',
    service: 'Clutch Wire Replacement',
    location: 'Malad West',
    date: 'Oct 21, 09:20 AM',
    status: 'Completed',
    rating: 4.0,
    earnings: 950
  },
  {
    id: 'hist-8',
    jobId: '#JOB-8914',
    customer: 'Devendra Joshi',
    service: 'Full Vehicle General Inspection',
    location: 'Borivali',
    date: 'Oct 20, 02:15 PM',
    status: 'Completed',
    rating: 5,
    earnings: 3200
  }
];

export const WEEKLY_EARNINGS_SERIES = [
  { day: 'Mon', amount: 3200, jobs: 4 },
  { day: 'Tue', amount: 4100, jobs: 6 },
  { day: 'Wed', amount: 2800, jobs: 3 },
  { day: 'Thu', amount: 5500, jobs: 7 },
  { day: 'Fri', amount: 3900, jobs: 5 },
  { day: 'Sat', amount: 6100, jobs: 9 },
  { day: 'Sun', amount: 4850, jobs: 8 },
];

export const NEARBY_REQUESTS = INITIAL_NEARBY_REQUESTS;
export const CONVERSATIONS_DATA = INITIAL_CONVERSATIONS;
export const ALERT_NOTIFICATIONS = INITIAL_ALERTS;
export const SERVICE_HISTORY_ITEMS = INITIAL_SERVICE_HISTORY;
