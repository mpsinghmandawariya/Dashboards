import React, { useState } from 'react';
import { PRO_PROFILE } from '../data/mockData';
import { ProStatus } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  proStatus: ProStatus;
  onToggleStatus: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  proStatus,
  onToggleStatus
}) => {
  const [serviceRadius, setServiceRadius] = useState<number>(15);
  const [autoAccept, setAutoAccept] = useState<boolean>(false);
  const [soundAlerts, setSoundAlerts] = useState<boolean>(true);
  const [saveToast, setSaveToast] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSaveToast(true);
    setTimeout(() => {
      setSaveToast(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FFFFFF] border border-[#1A1A1A]/20 shadow-2xl max-w-lg w-full p-6 flex flex-col gap-4">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-3">
            <img
              src={PRO_PROFILE.avatar}
              alt={PRO_PROFILE.name}
              className="w-12 h-12 object-cover border border-[#1A1A1A]/20"
            />
            <div>
              <h3 className="font-serif italic text-lg sm:text-xl text-[#1A1A1A]">{PRO_PROFILE.name}</h3>
              <p className="text-xs text-[#555] font-light">{PRO_PROFILE.title} • {PRO_PROFILE.experience}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#888] hover:text-[#1A1A1A] p-1 cursor-pointer transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Profile Details & Preferences */}
        <div className="space-y-4 text-xs">
          {/* Status Row */}
          <div className="flex justify-between items-center p-3 bg-[#F5F2EB] border border-[#1A1A1A]/10">
            <div>
              <p className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] font-mono">Service Availability</p>
              <p className="text-[11px] text-[#666] font-light">Status: {proStatus}</p>
            </div>
            <button
              onClick={onToggleStatus}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                proStatus === 'Online'
                  ? 'bg-[#2D5A3B] text-[#F9F7F2] border-[#2D5A3B]'
                  : 'bg-[#1A1A1A] text-[#F9F7F2] border-[#1A1A1A]'
              }`}
            >
              Switch to {proStatus === 'Online' ? 'Offline' : 'Online'}
            </button>
          </div>

          {/* Service Radius Slider */}
          <div className="p-3 bg-[#FFFFFF] border border-[#1A1A1A]/10">
            <div className="flex justify-between mb-2">
              <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] font-mono">Dispatch Perimeter</span>
              <span className="font-mono font-bold text-xs text-[#1A1A1A]">{serviceRadius} km radius</span>
            </div>
            <input
              type="range"
              min={5}
              max={35}
              step={1}
              value={serviceRadius}
              onChange={(e) => setServiceRadius(Number(e.target.value))}
              className="w-full accent-[#1A1A1A] cursor-pointer"
            />
          </div>

          {/* Toggle Switches */}
          <div className="space-y-2">
            <label className="flex items-center justify-between p-2.5 bg-[#F5F2EB] border border-[#1A1A1A]/10 cursor-pointer">
              <span className="font-medium text-[#1A1A1A] text-xs">Acoustic notifications for emergency dispatches</span>
              <input
                type="checkbox"
                checked={soundAlerts}
                onChange={() => setSoundAlerts(!soundAlerts)}
                className="accent-[#1A1A1A] h-4 w-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 bg-[#F5F2EB] border border-[#1A1A1A]/10 cursor-pointer">
              <span className="font-medium text-[#1A1A1A] text-xs">Auto-accept preferred recurring fleet contracts</span>
              <input
                type="checkbox"
                checked={autoAccept}
                onChange={() => setAutoAccept(!autoAccept)}
                className="accent-[#1A1A1A] h-4 w-4 cursor-pointer"
              />
            </label>
          </div>

          {/* Specializations & Badges */}
          <div>
            <span className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/60 block mb-1.5">
              Accredited Masteries
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRO_PROFILE.specialties.map((spec) => (
                <span key={spec} className="px-2.5 py-1 bg-[#F5F2EB] text-[#1A1A1A] border border-[#1A1A1A]/15 font-mono font-bold text-[10px]">
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>

        {saveToast && (
          <div className="p-2 bg-[#1A1A1A] text-[#F9F7F2] text-xs font-mono font-bold text-center animate-fade-in border border-white/10">
            ✓ Preferences committed to record
          </div>
        )}

        {/* Footer */}
        <div className="flex gap-2.5 pt-3 border-t border-[#1A1A1A]/10">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-[#1A1A1A]/20 font-bold text-[10px] uppercase tracking-wider text-[#666] hover:bg-[#F5F2EB] cursor-pointer"
          >
            Dismiss
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 bg-[#1A1A1A] text-[#F9F7F2] font-bold text-[10px] uppercase tracking-wider hover:bg-[#333] shadow-xs cursor-pointer"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};
