import React, { useState } from 'react';
import {
  NavigationTab,
  ProStatus,
  ServiceJob,
  MaintenanceIssue,
  Conversation,
  AlertNotification,
  ServiceHistoryItem,
  JobStatusStep,
} from './types';
import {
  INITIAL_ACTIVE_JOB,
  NEARBY_REQUESTS,
  INITIAL_MAINTENANCE_ISSUES,
  CONVERSATIONS_DATA,
  ALERT_NOTIFICATIONS,
  SERVICE_HISTORY_ITEMS,
  PRO_PROFILE,
} from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { TopAppBar } from './components/TopAppBar';
import { DashboardView } from './components/DashboardView';
import { ActiveJobView } from './components/ActiveJobView';
import { NearbyRequestsView } from './components/NearbyRequestsView';
import { MessagesView } from './components/MessagesView';
import { EarningsView } from './components/EarningsView';
import { NewIssueModal } from './components/NewIssueModal';
import { JobDetailsModal } from './components/JobDetailsModal';
import { ProfileModal } from './components/ProfileModal';
import { NotificationsModal } from './components/NotificationsModal';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Pro & Service States
  const [proStatus, setProStatus] = useState<ProStatus>('Online');
  const [activeJob, setActiveJob] = useState<ServiceJob>(INITIAL_ACTIVE_JOB);
  const [nearbyRequests, setNearbyRequests] = useState<ServiceJob[]>(NEARBY_REQUESTS);
  const [maintenanceIssues, setMaintenanceIssues] = useState<MaintenanceIssue[]>(INITIAL_MAINTENANCE_ISSUES);
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS_DATA);
  const [activeChatId, setActiveChatId] = useState<string>('c1');
  const [alerts, setAlerts] = useState<AlertNotification[]>(ALERT_NOTIFICATIONS);
  const [historyItems, setHistoryItems] = useState<ServiceHistoryItem[]>(SERVICE_HISTORY_ITEMS);

  // Global Search
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Modals State
  const [isNewIssueModalOpen, setIsNewIssueModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [selectedJobForModal, setSelectedJobForModal] = useState<ServiceJob | null>(null);
  const [selectedIssueForModal, setSelectedIssueForModal] = useState<MaintenanceIssue | null>(null);

  // Toast / System Banner Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleToggleProStatus = () => {
    const nextStatus: ProStatus =
      proStatus === 'Online' ? 'Busy' : proStatus === 'Busy' ? 'Offline' : 'Online';
    setProStatus(nextStatus);
    showToast(`Status updated to ${nextStatus}`);
  };

  const handleChangeProStatus = (status: ProStatus) => {
    setProStatus(status);
    showToast(`Status updated to ${status}`);
  };

  // Job Actions
  const handleAcceptJob = (jobToAccept: ServiceJob) => {
    // Remove from nearby and set as active job
    setNearbyRequests((prev) => prev.filter((j) => j.id !== jobToAccept.id));
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const acceptedJob: ServiceJob = {
      ...jobToAccept,
      status: 'Accepted',
      statusTimes: {
        ...jobToAccept.statusTimes,
        accepted: nowTime,
      },
    };
    setActiveJob(acceptedJob);
    setActiveTab('active-job');
    showToast(`Accepted job #${acceptedJob.jobCode} for ${acceptedJob.customer.name}`);
  };

  const handleUpdateJobStatus = (newStatus: JobStatusStep) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updatedStatusTimes = { ...activeJob.statusTimes };

    if (newStatus === 'On The Way') updatedStatusTimes.onTheWay = nowTime;
    if (newStatus === 'Arrived') updatedStatusTimes.arrived = nowTime;
    if (newStatus === 'In Service') updatedStatusTimes.inService = nowTime;
    if (newStatus === 'Completed') updatedStatusTimes.completed = nowTime;

    setActiveJob({
      ...activeJob,
      status: newStatus,
      statusTimes: updatedStatusTimes,
    });
    showToast(`Job status updated: ${newStatus}`);
  };

  const handleToggleChecklistItem = (itemId: string) => {
    if (!activeJob.checklist) return;
    const updated = activeJob.checklist.map((item) =>
      item.id === itemId ? { ...item, done: !item.done } : item
    );
    setActiveJob({ ...activeJob, checklist: updated });
  };

  const handleCompleteJob = (actualAmount: number, notes: string) => {
    handleUpdateJobStatus('Completed');

    // Add to history
    const newHistoryItem: ServiceHistoryItem = {
      id: `h-${Date.now()}`,
      jobId: `#${activeJob.jobCode}`,
      customer: activeJob.customer.name,
      service: activeJob.serviceType,
      location: activeJob.location.area,
      date: 'Today ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Completed',
      earnings: actualAmount,
      rating: 5,
    };

    setHistoryItems((prev) => [newHistoryItem, ...prev]);

    // Send confirmation alert
    const newAlert: AlertNotification = {
      id: `alt-${Date.now()}`,
      title: `Payment Received: ₹${actualAmount.toLocaleString()}`,
      subtitle: `Completed #${activeJob.jobCode} (${activeJob.customer.name})`,
      time: 'Just now',
      type: 'payment',
      icon: 'payments',
      iconBg: 'bg-[#e8f5e9]',
      iconColor: 'text-[#1b5e20]',
      read: false,
    };
    setAlerts((prev) => [newAlert, ...prev]);
    showToast(`Job #${activeJob.jobCode} completed! Earnings of ₹${actualAmount} recorded.`);
  };

  // Messages Actions
  const handleSendMessage = (chatId: string, text: string, estimateCard?: any) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: 'user' as const,
      text,
      time: nowTime,
      estimateCard,
    };

    setConversations((prev) =>
      prev.map((chat) => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMsg],
            lastMessage: text,
            lastTime: nowTime,
          };
        }
        return chat;
      })
    );
  };

  // Maintenance Issue Creation
  const handleCreateNewIssue = (
    newIssueData: Omit<MaintenanceIssue, 'id' | 'code' | 'reportedDate' | 'reportedTime'>
  ) => {
    const nextNum = 1026 + maintenanceIssues.length;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newIssue: MaintenanceIssue = {
      ...newIssueData,
      id: `iss-${Date.now()}`,
      code: `ISS-${nextNum}`,
      reportedDate: 'Today',
      reportedTime: nowTime,
      assignedAvatar:
        newIssueData.assignedTo === 'Mahipal'
          ? PRO_PROFILE.avatar
          : undefined,
    };

    setMaintenanceIssues((prev) => [newIssue, ...prev]);
    showToast(`New issue #${newIssue.code} registered and dispatched.`);
  };

  // Dynamic View Titles
  const viewTitles: Record<NavigationTab, string> = {
    dashboard: 'Mechanic Pro Dashboard',
    nearby: 'Maintenance & Service Requests',
    'active-job': 'Active Job Tracker',
    messages: 'Communications & Messages',
    earnings: 'Earnings & Performance',
    history: 'Completed Service History',
    profile: 'Service Pro Profile',
    maintenance: 'Maintenance Operations',
    notifications: 'Notifications & Alerts',
    settings: 'System & Profile Settings',
    help: 'Support & Help Center',
  };

  return (
    <div className="flex h-screen w-full bg-[#F9F7F2] font-sans antialiased text-[#1A1A1A] overflow-hidden selection:bg-[#1A1A1A] selection:text-[#F9F7F2]">
      {/* Toast Notification Banner (Editorial Aesthetic) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-[#F9F7F2] px-5 py-3.5 shadow-xl flex items-center gap-3 border border-white/15 animate-fade-in text-xs font-mono uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#52B788] animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Persistent Left Navigation Sidebar */}
      <Sidebar
        currentTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setIsMobileMenuOpen(false);
        }}
        unreadMessagesCount={conversations.reduce((acc, c) => acc + c.unreadCount, 0)}
        proStatus={proStatus}
        onToggleStatus={handleToggleProStatus}
        mobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        onOpenSettings={() => setIsProfileModalOpen(true)}
        onOpenHelp={() => showToast('Mechanic Pro Dispatcher • Help & Field Manual v2.4')}
      />

      {/* Main App Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0 md:pl-[260px]">
        {/* Sticky Top App Bar */}
        <TopAppBar
          title={viewTitles[activeTab]}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenNotifications={() => setIsNotificationsModalOpen(true)}
          onOpenSettings={() => setIsProfileModalOpen(true)}
          onOpenProfile={() => setIsProfileModalOpen(true)}
          unreadAlertsCount={alerts.filter((a) => !a.read).length}
          proStatus={proStatus}
          onToggleStatus={handleToggleProStatus}
          searchQuery={globalSearchQuery}
          onSearchChange={setGlobalSearchQuery}
        />

        {/* Dynamic Main Viewport Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#F9F7F2]">
          {activeTab === 'dashboard' && (
            <DashboardView
              proStatus={proStatus}
              onChangeProStatus={handleChangeProStatus}
              nearbyRequests={nearbyRequests}
              onAcceptJob={handleAcceptJob}
              onViewJobDetails={(job) => setSelectedJobForModal(job)}
              onNavigateTab={(tab) => setActiveTab(tab)}
              activeJob={activeJob}
            />
          )}

          {activeTab === 'active-job' && (
            <ActiveJobView
              job={activeJob}
              onUpdateJobStatus={handleUpdateJobStatus}
              onOpenChatWithCustomer={() => {
                setActiveChatId('c1');
                setActiveTab('messages');
              }}
              onToggleChecklistItem={handleToggleChecklistItem}
              onCompleteJob={handleCompleteJob}
            />
          )}

          {activeTab === 'nearby' && (
            <NearbyRequestsView
              issues={maintenanceIssues}
              serviceJobs={nearbyRequests}
              onOpenNewIssueModal={() => setIsNewIssueModalOpen(true)}
              onViewIssueDetails={(issue) => setSelectedIssueForModal(issue)}
              onAcceptServiceJob={handleAcceptJob}
              onViewJobDetails={(job) => setSelectedJobForModal(job)}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesView
              conversations={conversations}
              activeChatId={activeChatId}
              onSelectChat={(id) => setActiveChatId(id)}
              onSendMessage={handleSendMessage}
              alerts={alerts}
              onClearAlerts={() => setAlerts([])}
              onOpenJobDetails={(jobCode) => {
                setSelectedJobForModal(activeJob);
              }}
            />
          )}

          {(activeTab === 'earnings' || activeTab === 'history') && (
            <EarningsView
              historyItems={historyItems}
              onOpenJobDetail={(jobId) => {
                setSelectedJobForModal(activeJob);
              }}
            />
          )}

          {activeTab === 'profile' && (
            <div className="max-w-3xl mx-auto bg-white p-8 border border-[#1A1A1A]/10 shadow-xs space-y-6">
              <div className="flex items-center gap-5 pb-6 border-b border-[#1A1A1A]/10">
                <img
                  src={PRO_PROFILE.avatar}
                  alt={PRO_PROFILE.name}
                  className="w-16 h-16 object-cover border border-[#1A1A1A]/20"
                />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/60 block mb-1">
                    Master Technician Profile
                  </span>
                  <h2 className="text-2xl font-serif italic text-[#1A1A1A]">{PRO_PROFILE.name}</h2>
                  <p className="text-xs text-[#555] font-light mt-0.5">{PRO_PROFILE.title} • {PRO_PROFILE.rating} ★ Rated</p>
                  <p className="text-[11px] font-mono text-[#777] mt-1">{PRO_PROFILE.phone} • {PRO_PROFILE.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-5 bg-[#F5F2EB] border border-[#1A1A1A]/10">
                  <span className="font-bold text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/70 block mb-3">
                    Specializations & Disciplines
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRO_PROFILE.specialties.map((s) => (
                      <span key={s} className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] font-medium text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 bg-[#F5F2EB] border border-[#1A1A1A]/10">
                  <span className="font-bold text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/70 block mb-3">
                    Performance Record
                  </span>
                  <p className="font-serif italic text-lg text-[#1A1A1A]">87 Completed Jobs</p>
                  <p className="text-xs text-[#2D5A3B] font-mono font-medium mt-1">₹96,500 Recorded Lifetime Revenue</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#1A1A1A]/10">
                <button
                  onClick={() => setIsProfileModalOpen(true)}
                  className="px-6 py-2.5 bg-[#1A1A1A] text-[#F9F7F2] text-[11px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors"
                >
                  Edit Availability & Settings
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals & Drawers */}
      <NewIssueModal
        isOpen={isNewIssueModalOpen}
        onClose={() => setIsNewIssueModalOpen(false)}
        onSubmit={handleCreateNewIssue}
      />

      <JobDetailsModal
        job={selectedJobForModal}
        issue={selectedIssueForModal}
        onClose={() => {
          setSelectedJobForModal(null);
          setSelectedIssueForModal(null);
        }}
        onNavigateToActiveJob={(job) => {
          setActiveJob(job);
          setActiveTab('active-job');
        }}
        onOpenChatWithCustomer={() => {
          setActiveChatId('c1');
          setActiveTab('messages');
        }}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        proStatus={proStatus}
        onToggleStatus={handleToggleProStatus}
      />

      <NotificationsModal
        isOpen={isNotificationsModalOpen}
        onClose={() => setIsNotificationsModalOpen(false)}
        alerts={alerts}
        onClearAlerts={() => setAlerts([])}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />
    </div>
  );
}
