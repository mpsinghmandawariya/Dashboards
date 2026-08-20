import React from 'react';
import { ServiceJob, MaintenanceIssue } from '../types';

interface JobDetailsModalProps {
  job: ServiceJob | null;
  issue: MaintenanceIssue | null;
  onClose: () => void;
  onNavigateToActiveJob?: (job: ServiceJob) => void;
  onOpenChatWithCustomer?: () => void;
}

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  job,
  issue,
  onClose,
  onNavigateToActiveJob,
  onOpenChatWithCustomer
}) => {
  if (!job && !issue) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FFFFFF] border border-[#1A1A1A]/20 shadow-2xl max-w-lg w-full p-6 flex flex-col gap-4">
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F5F2EB] text-[#1A1A1A] border border-[#1A1A1A]/20 flex items-center justify-center font-bold text-xs">
              <span className="material-symbols-outlined text-[20px]">
                {job ? (job.serviceType.includes('Bike') ? 'two_wheeler' : 'directions_car') : 'home_repair_service'}
              </span>
            </div>
            <div>
              <h3 className="font-serif italic text-lg sm:text-xl text-[#1A1A1A]">
                {job ? job.customer.name : issue?.title}
              </h3>
              <p className="text-[10px] font-mono text-[#888]">
                Dossier #{job ? job.jobCode : issue?.code}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#888] hover:text-[#1A1A1A] p-1 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-3 text-xs">
          {job && (
            <>
              <div className="flex justify-between items-center p-3 bg-[#F5F2EB] border border-[#1A1A1A]/10">
                <div>
                  <span className="text-[#1A1A1A]/50 uppercase tracking-widest text-[9px] font-mono font-bold block">
                    Service Scope
                  </span>
                  <span className="font-serif italic text-sm font-bold text-[#1A1A1A]">{job.serviceType}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#1A1A1A]/50 uppercase tracking-widest text-[9px] font-mono font-bold block">
                    Vehicle Model
                  </span>
                  <span className="font-mono font-bold text-xs text-[#1A1A1A]">{job.vehicleModel}</span>
                </div>
              </div>

              <div className="p-3 bg-[#9E472A]/10 border border-[#9E472A]/30">
                <span className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#9E472A] block mb-0.5">
                  Reported Malfunction:
                </span>
                <p className="text-xs text-[#1A1A1A] font-light leading-relaxed">{job.issue}</p>
              </div>

              <div className="space-y-2 p-3 bg-[#FFFFFF] border border-[#1A1A1A]/10">
                <div className="flex justify-between">
                  <span className="text-[#777]">Customer Contact:</span>
                  <span className="font-mono font-bold text-[#1A1A1A]">{job.customer.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777]">Assigned Coordinates:</span>
                  <span className="font-light text-[#1A1A1A] text-right">{job.location.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777]">Distance / ETA:</span>
                  <span className="font-mono font-bold text-[#1A1A1A]">
                    {job.location.distance} ({job.location.eta})
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#1A1A1A]/10 pt-2 mt-1">
                  <span className="text-[#777]">Initial Estimate:</span>
                  <span className="font-mono font-bold text-[#2D5A3B]">
                    ₹{job.estimate?.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            </>
          )}

          {issue && (
            <>
              <div className="p-3 bg-[#F5F2EB] border border-[#1A1A1A]/10 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#777]">Location / Property:</span>
                  <span className="font-serif italic font-bold text-[#1A1A1A]">{issue.property} ({issue.unit})</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#777]">Priority Level:</span>
                  <span className={`font-mono text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider border ${
                    issue.priority === 'High' ? 'bg-[#9E472A]/10 text-[#9E472A] border-[#9E472A]/30' : 'bg-[#1A1A1A]/10 text-[#1A1A1A] border-[#1A1A1A]/20'
                  }`}>
                    {issue.priority}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777]">Lifecycle Status:</span>
                  <span className="font-mono font-bold text-[#1A1A1A]">{issue.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777]">Dispatched Timestamp:</span>
                  <span className="font-mono text-[#888]">{issue.reportedTime}, {issue.reportedDate}</span>
                </div>
              </div>

              {issue.description && (
                <div className="p-3 bg-white border border-[#1A1A1A]/10">
                  <span className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#1A1A1A]/60 block mb-1">
                    Technician Briefing:
                  </span>
                  <p className="text-xs text-[#555] font-light leading-relaxed">{issue.description}</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Actions */}
        <div className="flex gap-2.5 pt-3 border-t border-[#1A1A1A]/10">
          {job && onNavigateToActiveJob && (
            <button
              onClick={() => {
                onNavigateToActiveJob(job);
                onClose();
              }}
              className="flex-1 py-2.5 bg-[#1A1A1A] text-[#F9F7F2] font-bold text-[10px] uppercase tracking-wider hover:bg-[#333] transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">navigation</span>
              <span>Open Active Tracker</span>
            </button>
          )}

          {job && onOpenChatWithCustomer && (
            <button
              onClick={() => {
                onOpenChatWithCustomer();
                onClose();
              }}
              className="px-4 py-2.5 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider hover:bg-[#EAE5D8] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">chat</span>
              <span>Dispatch Chat</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2.5 border border-[#1A1A1A]/20 text-[#666] font-bold text-[10px] uppercase tracking-wider hover:bg-[#F5F2EB] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
