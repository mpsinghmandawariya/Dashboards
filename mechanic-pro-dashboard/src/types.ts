export type NavigationTab = 
  | 'dashboard'
  | 'nearby'
  | 'active-job'
  | 'history'
  | 'earnings'
  | 'messages'
  | 'notifications'
  | 'profile'
  | 'maintenance'
  | 'help'
  | 'settings';

export type ProStatus = 'Online' | 'Busy' | 'Offline';

export interface Customer {
  name: string;
  phone: string;
  avatar?: string;
  rating: number;
  initials?: string;
}

export type JobStatusStep = 
  | 'Requested'
  | 'Searching'
  | 'Accepted'
  | 'On The Way'
  | 'Arrived'
  | 'In Service'
  | 'Completed'
  | 'Cancelled';

export interface EstimateInfo {
  amount: number;
  description: string;
  estTime: string;
  status?: 'pending' | 'accepted' | 'declined';
}

export interface ServiceJob {
  id: string;
  jobCode: string;
  customer: Customer;
  serviceType: string;
  vehicleModel: string;
  issue: string;
  priority: 'High' | 'Standard' | 'Medium' | 'Low';
  location: {
    address: string;
    area: string;
    distance: string;
    eta: string;
    lat: number;
    lng: number;
  };
  status: JobStatusStep;
  statusTimes: {
    requested: string;
    searching?: string;
    accepted?: string;
    onTheWay?: string;
    arrived?: string;
    inService?: string;
    completed?: string;
  };
  estimate?: EstimateInfo;
  actualCost?: number;
  notes?: string;
  rating?: number;
  checklist?: Array<{ id: string; task: string; done: boolean }>;
}

export interface MaintenanceIssue {
  id: string;
  code: string;
  title: string;
  property: string;
  unit: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Assigned' | 'Resolved';
  assignedTo?: string;
  assignedAvatar?: string;
  reportedDate: string;
  reportedTime: string;
  description?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'partner' | 'system';
  senderName?: string;
  avatar?: string;
  text: string;
  time: string;
  read?: boolean;
  estimateCard?: {
    amount: number;
    title: string;
    estTime: string;
    status?: 'pending' | 'accepted' | 'declined';
  };
}

export interface Conversation {
  id: string;
  partnerName: string;
  partnerRole: string;
  partnerAvatar?: string;
  avatarInitials?: string;
  avatarBgColor?: string;
  online: boolean;
  jobId?: string;
  lastMessage: string;
  lastTime: string;
  unreadCount: number;
  issueCode?: string;
  messages: ChatMessage[];
}

export interface AlertNotification {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  type: 'job' | 'accepted' | 'reminder' | 'payment' | 'system';
  icon: string;
  iconBg: string;
  iconColor: string;
  read: boolean;
  linkTab?: NavigationTab;
}

export interface ServiceHistoryItem {
  id: string;
  jobId: string;
  customer: string;
  service: string;
  location: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
  rating?: number;
  earnings: number;
}
