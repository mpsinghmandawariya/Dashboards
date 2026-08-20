import React, { useState } from 'react';
import { MaintenanceIssue } from '../types';

interface NewIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (issue: Omit<MaintenanceIssue, 'id' | 'code' | 'reportedDate' | 'reportedTime'>) => void;
}

export const NewIssueModal: React.FC<NewIssueModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [title, setTitle] = useState('');
  const [property, setProperty] = useState('Sunrise Residency');
  const [unit, setUnit] = useState('Unit 3A');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('Mahipal');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      property,
      unit,
      priority,
      status: 'Open',
      description: description.trim(),
      assignedTo: assignedTo || undefined
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FFFFFF] border border-[#1A1A1A]/20 shadow-2xl max-w-lg w-full p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">add_task</span>
            </div>
            <div>
              <h3 className="font-serif italic text-lg sm:text-xl text-[#1A1A1A]">Record Work Order</h3>
              <p className="text-[10px] font-mono text-[#888]">Dispatch issue to technician roster</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#888] hover:text-[#1A1A1A] p-1 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/70 block mb-1">
              Issue Subject *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Water heater pilot ignition failure"
              className="w-full px-3.5 py-2.5 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] placeholder-[#888] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/70 block mb-1">
                Premises
              </label>
              <select
                value={property}
                onChange={(e) => setProperty(e.target.value)}
                className="w-full px-3 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
              >
                <option value="Sunrise Residency">Sunrise Residency</option>
                <option value="240 West Avenue">240 West Avenue</option>
                <option value="Green Heights">Green Heights</option>
                <option value="City View Apartments">City View Apartments</option>
                <option value="101 Azure Heights">101 Azure Heights</option>
              </select>
            </div>

            <div>
              <label className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/70 block mb-1">
                Unit / Zone
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="e.g. Unit 4B / Mechanical"
                className="w-full px-3.5 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] placeholder-[#888] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/70 block mb-1">
                Priority Class
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full px-3 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
              >
                <option value="High">High (Immediate Urgent)</option>
                <option value="Medium">Medium (Standard)</option>
                <option value="Low">Low (Scheduled Routine)</option>
              </select>
            </div>

            <div>
              <label className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/70 block mb-1">
                Assigned Specialist
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full px-3 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
              >
                <option value="Mahipal">Mahipal (Lead Specialist)</option>
                <option value="Tech B">Tech B (HVAC Specialist)</option>
                <option value="Unassigned">Leave Open</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/70 block mb-1">
              Diagnostic Notes / Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe symptoms, noise, mechanical telemetry, or tenant remarks..."
              className="w-full p-3 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] placeholder-[#888] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          <div className="flex gap-3 pt-3 border-t border-[#1A1A1A]/10">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border border-[#1A1A1A]/20 font-bold text-[10px] uppercase tracking-wider text-[#666] hover:bg-[#F5F2EB] cursor-pointer"
            >
              Dismiss
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-[#1A1A1A] text-[#F9F7F2] font-bold text-[10px] uppercase tracking-wider hover:bg-[#333] shadow-xs cursor-pointer"
            >
              Dispatch Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
