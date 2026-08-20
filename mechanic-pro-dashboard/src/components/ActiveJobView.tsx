import React, { useState } from 'react';
import { ServiceJob, JobStatusStep } from '../types';

interface ActiveJobViewProps {
  job: ServiceJob;
  onUpdateJobStatus: (newStatus: JobStatusStep) => void;
  onOpenChatWithCustomer: () => void;
  onToggleChecklistItem: (itemId: string) => void;
  onCompleteJob: (actualAmount: number, notes: string) => void;
}

export const ActiveJobView: React.FC<ActiveJobViewProps> = ({
  job,
  onUpdateJobStatus,
  onOpenChatWithCustomer,
  onToggleChecklistItem,
  onCompleteJob
}) => {
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [completionAmount, setCompletionAmount] = useState<number>(job.estimate?.amount || 1850);
  const [serviceNotes, setServiceNotes] = useState<string>('Replaced worn timing chain and adjusted tensioner. Cleaned spark plug gap and tuned carburetor idle RPM.');
  const [callAlert, setCallAlert] = useState<string | null>(null);

  const steps: Array<{ step: JobStatusStep; label: string; time?: string; desc?: string }> = [
    { step: 'Requested', label: 'Requested', time: job.statusTimes.requested || '10:42 AM' },
    { step: 'Searching', label: 'Searching', time: job.statusTimes.searching || '10:43 AM' },
    { step: 'Accepted', label: 'Accepted', time: job.statusTimes.accepted || '10:45 AM' },
    { step: 'On The Way', label: 'On The Way', time: job.statusTimes.onTheWay || '10:48 AM', desc: 'Currently En Route' },
    { step: 'Arrived', label: 'Arrived', time: job.statusTimes.arrived, desc: 'At Customer Location' },
    { step: 'In Service', label: 'In Service', time: job.statusTimes.inService, desc: 'Repair Work Underway' },
    { step: 'Completed', label: 'Completed', time: job.statusTimes.completed, desc: 'Payment & Handover' },
  ];

  const stepOrder: JobStatusStep[] = [
    'Requested',
    'Searching',
    'Accepted',
    'On The Way',
    'Arrived',
    'In Service',
    'Completed',
  ];

  const currentIndex = stepOrder.indexOf(job.status);

  const handleNextStep = (targetStep: JobStatusStep) => {
    if (targetStep === 'Completed') {
      setShowCompletionModal(true);
    } else {
      onUpdateJobStatus(targetStep);
    }
  };

  const handleCall = () => {
    setCallAlert(`Calling customer ${job.customer.name} at ${job.customer.phone}...`);
    setTimeout(() => setCallAlert(null), 3500);
  };

  return (
    <div id="active-job-view" className="flex flex-col gap-6 max-w-[1440px] mx-auto w-full">
      {/* Job Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 pb-3 border-b border-[#1A1A1A]/10">
        <div>
          <div className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/50 mb-1">
            Service Tracking Console
          </div>
          <div className="flex items-center gap-3">
            <h1 className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A]">
              Active Job #{job.jobCode}
            </h1>
            <span className="text-[9px] uppercase tracking-widest font-bold bg-[#9E472A]/10 text-[#9E472A] px-2.5 py-0.5 border border-[#9E472A]/30">
              {job.priority} Priority
            </span>
          </div>
          <p className="text-xs text-[#666] mt-1 font-mono">
            Direct telemetry link for client <span className="font-serif italic text-[#1A1A1A] font-bold">{job.customer.name}</span>
          </p>
        </div>

        <div className="sm:text-right bg-[#FFFFFF] p-3 border border-[#1A1A1A]/10 shadow-xs">
          <p className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-[0.2em]">Estimated Arrival</p>
          <p className="font-serif italic text-xl text-[#2D5A3B] mt-0.5">
            {job.status === 'On The Way' ? job.location.eta : job.status === 'Arrived' ? 'Arrived On Site' : job.status === 'In Service' ? 'In Progress' : 'Completed'}
          </p>
        </div>
      </div>

      {/* Quick Call Notification Toast */}
      {callAlert && (
        <div className="bg-[#1A1A1A] text-[#F9F7F2] px-4 py-3 shadow-md flex items-center justify-between animate-fade-in border border-white/10 font-mono text-xs uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#52B788] text-[16px]">call</span>
            <span>{callAlert}</span>
          </div>
          <button onClick={() => setCallAlert(null)} className="text-[#F9F7F2]/60 hover:text-white cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Bento Grid Layout (Left 4 cols, Right 8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (Details & Status Timeline) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Customer Card */}
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 shadow-xs">
            <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-[#1A1A1A]/10">
              <div className="w-11 h-11 bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center font-serif italic text-base shadow-xs shrink-0">
                {job.customer.initials || 'RS'}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif italic text-base text-[#1A1A1A] truncate">{job.customer.name}</h3>
                <p className="text-xs text-[#555] flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] uppercase tracking-wider font-mono">Client</span>
                  <span className="text-[#1A1A1A]/20">•</span>
                  <span className="text-[#B87B18] font-bold text-xs">★ {job.customer.rating}</span>
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  id="btn-call-customer"
                  onClick={handleCall}
                  aria-label="Call Customer"
                  className="w-8 h-8 bg-[#F5F2EB] border border-[#1A1A1A]/15 hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
                  title="Call Customer"
                >
                  <span className="material-symbols-outlined text-[16px]">call</span>
                </button>
                <button
                  id="btn-chat-customer"
                  onClick={onOpenChatWithCustomer}
                  aria-label="Message Customer"
                  className="w-8 h-8 bg-[#F5F2EB] border border-[#1A1A1A]/15 hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
                  title="Open Chat"
                >
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                </button>
              </div>
            </div>

            {/* Service Specs Details */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-[#1A1A1A]/10">
                <span className="font-bold text-[#1A1A1A]/50 uppercase text-[9px] tracking-wider">Service</span>
                <span className="font-medium text-[#1A1A1A]">{job.serviceType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#1A1A1A]/10">
                <span className="font-bold text-[#1A1A1A]/50 uppercase text-[9px] tracking-wider">Vehicle</span>
                <span className="font-serif italic text-sm text-[#1A1A1A]">{job.vehicleModel}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#1A1A1A]/10">
                <span className="font-bold text-[#1A1A1A]/50 uppercase text-[9px] tracking-wider">Diagnosis</span>
                <span className="font-medium text-[#9E472A] text-right max-w-[180px]">{job.issue}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#1A1A1A]/10">
                <span className="font-bold text-[#1A1A1A]/50 uppercase text-[9px] tracking-wider">Distance</span>
                <span className="font-mono font-medium text-[#1A1A1A]">{job.location.distance}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="font-bold text-[#1A1A1A]/50 uppercase text-[9px] tracking-wider">Address</span>
                <span className="font-light text-[#1A1A1A] text-right truncate max-w-[180px]">{job.location.address}</span>
              </div>
            </div>
          </div>

          {/* Job Status Timeline */}
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 shadow-xs flex-1">
            <div className="flex justify-between items-baseline mb-4 pb-2 border-b border-[#1A1A1A]/10">
              <h3 className="font-serif italic text-base text-[#1A1A1A]">Dispatch Timeline</h3>
              <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 bg-[#F5F2EB] border border-[#1A1A1A]/15 text-[#1A1A1A] font-bold">
                {job.status}
              </span>
            </div>

            <div className="relative pl-1">
              {/* Timeline continuous vertical line */}
              <div className="absolute left-[15px] top-2 bottom-4 w-px bg-[#1A1A1A]/15" />

              <div className="space-y-4 relative">
                {steps.map((s, idx) => {
                  const isDone = currentIndex > idx;
                  const isCurrent = currentIndex === idx;

                  return (
                    <div key={s.step} className="flex items-start gap-3 relative">
                      {/* Step Circle Indicator */}
                      <div className="relative shrink-0 z-10">
                        {isDone ? (
                          <div className="w-5 h-5 bg-[#2D5A3B] text-white flex items-center justify-center">
                            <span className="material-symbols-outlined text-[12px]">check</span>
                          </div>
                        ) : isCurrent ? (
                          <div className="w-5 h-5 bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center font-mono text-[9px] ring-2 ring-[#1A1A1A]/20">
                            ●
                          </div>
                        ) : (
                          <div className="w-5 h-5 bg-[#F5F2EB] border border-[#1A1A1A]/20" />
                        )}
                      </div>

                      {/* Step Label & Timings */}
                      <div className="-mt-0.5 flex-1">
                        <div className="flex justify-between items-baseline">
                          <p
                            className={`text-xs ${
                              isCurrent
                                ? 'font-serif italic font-bold text-[#1A1A1A]'
                                : isDone
                                ? 'font-medium text-[#1A1A1A]'
                                : 'font-light text-[#888]'
                            }`}
                          >
                            {s.label}
                          </p>
                          {s.time && (
                            <span className="text-[10px] font-mono text-[#888]">
                              {s.time}
                            </span>
                          )}
                        </div>
                        {s.desc && (
                          <p className={`text-[10px] font-light mt-0.5 ${isCurrent ? 'text-[#1A1A1A]' : 'text-[#777]'}`}>
                            {s.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Inspection & Repair Checklist */}
          {job.checklist && job.checklist.length > 0 && (
            <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 shadow-xs">
              <div className="flex justify-between items-baseline mb-3 pb-2 border-b border-[#1A1A1A]/10">
                <h4 className="font-serif italic text-base text-[#1A1A1A]">Diagnostic Checklist</h4>
                <span className="text-[10px] font-mono text-[#1A1A1A]/60 font-bold uppercase">
                  {job.checklist.filter((c) => c.done).length}/{job.checklist.length} Completed
                </span>
              </div>
              <div className="space-y-1.5">
                {job.checklist.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-2.5 p-2 hover:bg-[#F5F2EB] cursor-pointer transition-colors border border-transparent hover:border-[#1A1A1A]/10"
                  >
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => onToggleChecklistItem(item.id)}
                      className="mt-0.5 h-3.5 w-3.5 accent-[#1A1A1A]"
                    />
                    <span className={`text-xs ${item.done ? 'line-through text-[#1A1A1A]/40 font-light' : 'text-[#1A1A1A] font-medium'}`}>
                      {item.task}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (Map & Action Buttons) */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Map Canvas with Route */}
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 shadow-xs flex-1 relative overflow-hidden flex flex-col min-h-[460px]">
            {/* Navigating Banner */}
            <div className="absolute top-0 left-0 right-0 p-3.5 z-10 pointer-events-none">
              <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#1A1A1A]/15 px-3 py-1.5 shadow-sm">
                <span className="material-symbols-outlined text-[#1A1A1A] text-[16px]">
                  navigation
                </span>
                <span className="text-xs font-serif italic text-[#1A1A1A]">
                  {job.status === 'On The Way'
                    ? 'Navigating to Customer Location'
                    : job.status === 'Arrived'
                    ? 'Arrived at Customer Location'
                    : job.status === 'In Service'
                    ? 'Service Diagnostics Active'
                    : 'Job Completed'}
                </span>
                <span className="text-[10px] bg-[#2D5A3B]/10 text-[#2D5A3B] font-mono px-2 py-0.5 border border-[#2D5A3B]/20 font-bold">
                  2.4 km • 12 Mins
                </span>
              </div>
            </div>

            {/* Simulated Live Route Map */}
            <div
              className="flex-1 w-full bg-cover bg-center relative"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbfrVCOglDyhF3hhnNlTzJvKVNnTzqE36YPUDjlZ-LYGXT2rrQBtr9PEXCQWxCPT3EJN-21SHmQRmo-inq1_Bi3G8AJAN4RSSCFP7ALotcFzNNe7aMK6lq74zBSHviUCT5Fn2-gjZaHW4_wCHUnhKEz5V1aCBBugBi6DvbVK7ipkjui4ZSUx25vBB4Pgp0kE1VGZfXdMFxTRqCZIm2lV5N2brU8a1YR8XQ9I-SMPLHAqq-8XMNMyFK')`,
              }}
            >
              {/* Route Overlay simulation */}
              <div className="absolute bottom-4 right-4 bg-[#FFFFFF]/95 backdrop-blur-sm p-3.5 border border-[#1A1A1A]/10 shadow-lg z-10 max-w-xs">
                <p className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#2D5A3B] text-[16px]">turn_right</span>
                  Next: In 200m turn right onto Sansad Marg
                </p>
                <p className="text-[10px] text-[#666] mt-1 font-mono">
                  Destination: {job.location.address}
                </p>
              </div>
            </div>
          </div>

          {/* Action Bar with 4 State Progression Buttons */}
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-4 shadow-xs grid grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Button 1: Start Navigation */}
            <button
              id="btn-action-nav"
              onClick={() => handleNextStep('On The Way')}
              className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                job.status === 'On The Way'
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] shadow-xs'
                  : 'bg-[#F5F2EB] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#EAE5D8]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">directions</span>
              <span>1. Navigation</span>
            </button>

            {/* Button 2: Mark Arrived */}
            <button
              id="btn-action-arrived"
              onClick={() => handleNextStep('Arrived')}
              className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                job.status === 'Arrived'
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] shadow-xs'
                  : 'bg-[#F5F2EB] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#EAE5D8]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span>2. Arrived</span>
            </button>

            {/* Button 3: Start Service */}
            <button
              id="btn-action-service"
              onClick={() => handleNextStep('In Service')}
              className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                job.status === 'In Service'
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] shadow-xs'
                  : 'bg-[#F5F2EB] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#EAE5D8]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">build</span>
              <span>3. In Service</span>
            </button>

            {/* Button 4: Complete Service */}
            <button
              id="btn-action-complete"
              onClick={() => handleNextStep('Completed')}
              className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                job.status === 'Completed'
                  ? 'bg-[#2D5A3B] text-white shadow-xs'
                  : 'bg-[#2D5A3B]/10 text-[#2D5A3B] border border-[#2D5A3B]/30 hover:bg-[#2D5A3B] hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>4. Complete</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal: Job Completion & Invoice Generator */}
      {showCompletionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/20 shadow-2xl max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex justify-between items-baseline pb-3 border-b border-[#1A1A1A]/10">
              <div>
                <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">Invoice Generation</div>
                <h3 className="font-serif italic text-xl text-[#1A1A1A]">Complete Job & Settle</h3>
              </div>
              <button
                onClick={() => setShowCompletionModal(false)}
                className="text-[#1A1A1A]/60 hover:text-[#1A1A1A] p-1 cursor-pointer font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-[10px] uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">
                  Final Billing Settlement Amount (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-serif italic text-sm text-[#1A1A1A]">₹</span>
                  <input
                    type="number"
                    value={completionAmount}
                    onChange={(e) => setCompletionAmount(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] font-mono text-base font-bold text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-[10px] uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">
                  Service Notes / Work Performed
                </label>
                <textarea
                  rows={3}
                  value={serviceNotes}
                  onChange={(e) => setServiceNotes(e.target.value)}
                  className="w-full p-3 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div className="p-3 bg-[#F5F2EB] border border-[#1A1A1A]/10 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#2D5A3B] text-[20px]">payments</span>
                <div>
                  <p className="font-bold text-xs text-[#1A1A1A]">Payment Method: UPI / Card / Cash Settlement</p>
                  <p className="text-[10px] text-[#666] font-light">Official digital receipt will be dispatched to client automatically.</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowCompletionModal(false)}
                className="flex-1 py-2.5 border border-[#1A1A1A]/30 font-bold text-[10px] uppercase tracking-widest text-[#1A1A1A] hover:bg-[#1A1A1A]/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onCompleteJob(completionAmount, serviceNotes);
                  setShowCompletionModal(false);
                }}
                className="flex-1 py-2.5 bg-[#1A1A1A] hover:bg-[#333] text-[#F9F7F2] font-bold text-[10px] uppercase tracking-widest shadow-xs cursor-pointer"
              >
                Confirm Settlement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
