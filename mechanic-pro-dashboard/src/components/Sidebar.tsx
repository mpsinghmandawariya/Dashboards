import React from 'react';
import { NavigationTab, ProStatus } from '../types';
import { PRO_PROFILE } from '../data/mockData';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  unreadMessagesCount: number;
  proStatus: ProStatus;
  onToggleStatus: () => void;
  mobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  unreadMessagesCount,
  proStatus,
  onToggleStatus,
  mobileMenuOpen,
  onCloseMobileMenu,
  onOpenSettings,
  onOpenHelp
}) => {
  const navItems: Array<{ id: NavigationTab; label: string; icon: string; badge?: number }> = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'nearby', label: 'Nearby Requests', icon: 'location_on' },
    { id: 'active-job', label: 'Active Job', icon: 'build' },
    { id: 'history', label: 'Service History', icon: 'history' },
    { id: 'earnings', label: 'Earnings', icon: 'payments' },
    { id: 'messages', label: 'Messages', icon: 'chat', badge: unreadMessagesCount },
    { id: 'notifications', label: 'Notifications', icon: 'notifications' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  const handleNavClick = (tab: NavigationTab) => {
    onSelectTab(tab);
    onCloseMobileMenu();
  };

  const content = (
    <div className="flex flex-col h-full py-6 px-4 bg-[#FFFFFF] border-r border-[#1A1A1A]/10">
      {/* Editorial Brand Header */}
      <div className="mb-6 px-2 pb-5 border-b border-[#1A1A1A]/10">
        <div className="text-[9px] tracking-[0.3em] font-bold uppercase text-[#1A1A1A]/50 mb-1">
          Operations • Dispatch
        </div>
        <div className="flex items-baseline gap-2">
          <h1 className="font-serif italic text-2xl text-[#1A1A1A] leading-none tracking-tight">Mechanic Pro</h1>
          <span className="text-[10px] font-mono text-[#1A1A1A]/40 uppercase">v2.4</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-medium mt-1.5 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
          <span>Field Master Console</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto space-y-1 pb-4 pr-1">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-xs uppercase tracking-wider transition-all duration-150 relative text-left group ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] font-bold shadow-xs'
                  : 'text-[#1A1A1A]/70 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] font-medium'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[18px] transition-colors ${
                  isActive ? 'material-symbols-fill text-[#F9F7F2]' : 'text-[#1A1A1A]/60 group-hover:text-[#1A1A1A]'
                }`}
              >
                {item.icon}
              </span>
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-xs ${
                    isActive ? 'bg-[#C85A32] text-white' : 'bg-[#1A1A1A] text-[#F9F7F2]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Controls */}
      <div className="mt-auto pt-4 border-t border-[#1A1A1A]/10 space-y-2">
        {/* Availability Toggle Box */}
        <button
          id="btn-status-toggle"
          onClick={onToggleStatus}
          className="w-full bg-[#F5F2EB] hover:bg-[#EAE5D8] text-[#1A1A1A] px-3.5 py-2.5 rounded-sm text-xs flex items-center justify-between transition-colors border border-[#1A1A1A]/10 group cursor-pointer"
          title="Click to toggle Online/Offline status"
        >
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                proStatus === 'Online'
                  ? 'bg-[#2D5A3B] ring-2 ring-[#2D5A3B]/20 animate-pulse'
                  : proStatus === 'Busy'
                  ? 'bg-[#B87B18] ring-2 ring-[#B87B18]/20'
                  : 'bg-[#8A857A]'
              }`}
            />
            <span className="font-bold text-[11px] uppercase tracking-wider text-[#1A1A1A]">{proStatus}</span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 group-hover:text-[#1A1A1A]">
            Switch
          </span>
        </button>

        {/* Footer Tabs */}
        <button
          id="nav-help"
          onClick={onOpenHelp}
          className="w-full flex items-center gap-3 px-3 py-2 text-[#1A1A1A]/70 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] transition-colors rounded-sm text-xs uppercase tracking-wider font-medium text-left cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">menu_book</span>
          <span>Field Manual</span>
        </button>

        <button
          id="nav-settings"
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 px-3 py-2 text-[#1A1A1A]/70 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] transition-colors rounded-sm text-xs uppercase tracking-wider font-medium text-left cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">tune</span>
          <span>Preferences</span>
        </button>

        {/* User Profile Snippet */}
        <div
          onClick={() => handleNavClick('profile')}
          className="mt-2 p-2.5 bg-[#F9F7F2] hover:bg-[#EFECE3] transition-colors border border-[#1A1A1A]/10 rounded-sm flex items-center gap-3 cursor-pointer"
        >
          <img
            src={PRO_PROFILE.avatar}
            alt={PRO_PROFILE.name}
            className="w-8 h-8 object-cover border border-[#1A1A1A]/20 shrink-0"
          />
          <div className="overflow-hidden min-w-0">
            <p className="text-xs font-serif italic text-[#1A1A1A] truncate">{PRO_PROFILE.name}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 truncate font-mono">{PRO_PROFILE.role}</p>
          </div>
          <span className="material-symbols-outlined text-[#1A1A1A]/40 text-[16px] ml-auto">
            arrow_forward
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        id="desktop-sidebar"
        className="hidden md:flex w-[260px] h-screen fixed left-0 top-0 bg-[#FFFFFF] border-r border-[#1A1A1A]/10 flex-col z-40"
      >
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobileMenu}
          />
          {/* Drawer Panel */}
          <div className="relative w-[280px] max-w-[85vw] bg-[#FFFFFF] h-full shadow-2xl flex flex-col z-50">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
