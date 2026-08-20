import React from 'react';
import { PRO_PROFILE } from '../data/mockData';
import { ProStatus } from '../types';

interface TopAppBarProps {
  title?: string;
  onOpenMobileMenu: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  unreadAlertsCount: number;
  proStatus: ProStatus;
  onToggleStatus: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'Mechanic Pro Dashboard',
  onOpenMobileMenu,
  onOpenNotifications,
  onOpenSettings,
  onOpenProfile,
  unreadAlertsCount,
  proStatus,
  onToggleStatus,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <header
      id="top-app-bar"
      className="flex justify-between items-center w-full px-4 sm:px-6 lg:px-8 sticky top-0 z-30 h-16 bg-[#FFFFFF] border-b border-[#1A1A1A]/10"
    >
      <div className="flex items-center gap-3 sm:gap-6 flex-1 min-w-0">
        {/* Mobile Hamburger Toggle */}
        <button
          id="btn-mobile-menu"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden p-2 text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-sm transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>

        {/* Title */}
        <div>
          <div className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/50 hidden sm:block">
            Console View
          </div>
          <h2 className="font-serif italic text-lg sm:text-2xl text-[#1A1A1A] tracking-tight leading-none truncate">
            {title}
          </h2>
        </div>

        {/* Search Bar on Desktop */}
        <div className="relative w-full max-w-md hidden md:block ml-4">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 text-[16px] pointer-events-none">
            search
          </span>
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tickets, parts, VIN..."
            className="w-full pl-8 pr-4 py-1.5 bg-[#F5F2EB] border border-[#1A1A1A]/15 rounded-sm text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/50 hover:text-[#1A1A1A] p-1 text-xs"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 ml-2">
        {/* Online Status Pill Badge (Header) */}
        <button
          id="btn-header-status"
          onClick={onToggleStatus}
          className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-sm text-[11px] uppercase tracking-wider font-bold border transition-all cursor-pointer ${
            proStatus === 'Online'
              ? 'bg-[#2D5A3B]/10 text-[#2D5A3B] border-[#2D5A3B]/30'
              : proStatus === 'Busy'
              ? 'bg-[#B87B18]/10 text-[#B87B18] border-[#B87B18]/30'
              : 'bg-[#1A1A1A]/5 text-[#1A1A1A]/60 border-[#1A1A1A]/20'
          }`}
          title="Click to change Pro Status"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              proStatus === 'Online'
                ? 'bg-[#2D5A3B]'
                : proStatus === 'Busy'
                ? 'bg-[#B87B18]'
                : 'bg-[#8A857A]'
            }`}
          />
          <span>{proStatus}</span>
        </button>

        {/* Notifications Icon Button with Badge */}
        <button
          id="btn-notifications"
          onClick={onOpenNotifications}
          aria-label="View notifications"
          className="p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-sm transition-colors relative cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          {unreadAlertsCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C85A32] rounded-full ring-2 ring-white" />
          )}
        </button>

        {/* Settings Button */}
        <button
          id="btn-settings-icon"
          onClick={onOpenSettings}
          aria-label="Settings"
          className="p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-sm transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">tune</span>
        </button>

        {/* User Profile Avatar */}
        <div
          id="btn-profile-avatar"
          onClick={onOpenProfile}
          className="w-8 h-8 object-cover border border-[#1A1A1A]/20 bg-[#F5F2EB] ml-1 cursor-pointer hover:border-[#1A1A1A] transition-all shrink-0"
          title="Open Profile"
        >
          <img
            src={PRO_PROFILE.avatar}
            alt={PRO_PROFILE.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};
