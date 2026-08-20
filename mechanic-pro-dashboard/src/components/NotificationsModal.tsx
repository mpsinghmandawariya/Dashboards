import React from 'react';
import { AlertNotification, NavigationTab } from '../types';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: AlertNotification[];
  onClearAlerts: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  alerts,
  onClearAlerts,
  onNavigateTab
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 sm:p-6 bg-black/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FFFFFF] border border-[#1A1A1A]/20 shadow-2xl max-w-md w-full p-5 flex flex-col gap-3 mt-14">
        <div className="flex justify-between items-center pb-2.5 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A1A1A] text-[18px]">
              notifications_active
            </span>
            <h3 className="font-serif italic text-base text-[#1A1A1A]">Dispatches & Alerts</h3>
            <span className="text-[10px] bg-[#F5F2EB] text-[#1A1A1A] px-2 py-0.5 border border-[#1A1A1A]/15 font-mono font-bold">
              {alerts.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {alerts.length > 0 && (
              <button
                onClick={onClearAlerts}
                className="text-[10px] font-bold uppercase tracking-wider text-[#9E472A] hover:underline cursor-pointer"
              >
                Clear All
              </button>
            )}
            <button onClick={onClose} className="text-[#888] hover:text-[#1A1A1A] p-1 cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>

        <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
          {alerts.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#888]">
              <span className="material-symbols-outlined text-4xl text-[#1A1A1A]/20 block mb-2">
                notifications_off
              </span>
              No pending dispatches
            </div>
          ) : (
            alerts.map((alt) => (
              <div
                key={alt.id}
                onClick={() => {
                  if (alt.type === 'job_request') onNavigateTab('nearby');
                  else if (alt.type === 'job_accepted') onNavigateTab('active-job');
                  else onNavigateTab('messages');
                  onClose();
                }}
                className="p-3 bg-[#FFFFFF] hover:bg-[#F5F2EB] border border-[#1A1A1A]/10 transition-colors cursor-pointer flex items-start gap-3"
              >
                <div
                  className={`w-7 h-7 ${alt.iconBg} flex items-center justify-center shrink-0 mt-0.5 border border-[#1A1A1A]/10`}
                >
                  <span className={`material-symbols-outlined ${alt.iconColor} text-[15px]`}>
                    {alt.icon}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-baseline">
                    <p className="text-xs font-serif italic font-bold text-[#1A1A1A] truncate">{alt.title}</p>
                    <span className="text-[9px] font-mono text-[#888]">{alt.time}</span>
                  </div>
                  <p className="text-[11px] text-[#666] mt-0.5 font-light">{alt.subtitle}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-2 border-t border-[#1A1A1A]/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] hover:bg-[#EAE5D8] text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
