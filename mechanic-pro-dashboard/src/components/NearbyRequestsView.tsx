import React, { useState } from 'react';
import { MaintenanceIssue, ServiceJob } from '../types';

interface NearbyRequestsViewProps {
  issues: MaintenanceIssue[];
  serviceJobs: ServiceJob[];
  onOpenNewIssueModal: () => void;
  onViewIssueDetails: (issue: MaintenanceIssue) => void;
  onAcceptServiceJob: (job: ServiceJob) => void;
  onViewJobDetails: (job: ServiceJob) => void;
}

export const NearbyRequestsView: React.FC<NearbyRequestsViewProps> = ({
  issues,
  serviceJobs,
  onOpenNewIssueModal,
  onViewIssueDetails,
  onAcceptServiceJob,
  onViewJobDetails
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'maintenance' | 'vehicle'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredIssues = issues.filter((iss) => {
    const matchesSearch =
      iss.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      iss.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      iss.property.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || iss.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || iss.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const filteredJobs = serviceJobs.filter((job) => {
    const matchesSearch =
      job.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.serviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.issue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.jobCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || job.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div id="nearby-requests-view" className="flex flex-col gap-6 max-w-[1440px] mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-[#1A1A1A]/10">
        <div>
          <div className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/50 mb-1">
            Dispatch Queue & Assigned Records
          </div>
          <h2 className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] tracking-tight">
            Maintenance & Service Queue
          </h2>
          <p className="text-xs sm:text-sm text-[#555] mt-1 font-light">
            Comprehensive field registry of property work orders, rapid diagnostics, and client service dispatches.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            id="btn-new-issue"
            onClick={onOpenNewIssueModal}
            className="bg-[#1A1A1A] text-[#F9F7F2] px-4 py-2.5 text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>File New Ticket</span>
          </button>
        </div>
      </div>

      {/* Scope Switcher Tabs */}
      <div className="flex border-b border-[#1A1A1A]/10 gap-6">
        <button
          onClick={() => setActiveTab('all')}
          className={`pb-3 text-xs uppercase tracking-wider font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'border-[#1A1A1A] text-[#1A1A1A]'
              : 'border-transparent text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
          }`}
        >
          All Requests ({filteredIssues.length + filteredJobs.length})
        </button>
        <button
          onClick={() => setActiveTab('maintenance')}
          className={`pb-3 text-xs uppercase tracking-wider font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'maintenance'
              ? 'border-[#1A1A1A] text-[#1A1A1A]'
              : 'border-transparent text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
          }`}
        >
          Property Issues ({filteredIssues.length})
        </button>
        <button
          onClick={() => setActiveTab('vehicle')}
          className={`pb-3 text-xs uppercase tracking-wider font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'vehicle'
              ? 'border-[#1A1A1A] text-[#1A1A1A]'
              : 'border-transparent text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
          }`}
        >
          Vehicle Jobs ({filteredJobs.length})
        </button>
      </div>

      {/* Controls / Filter Bar */}
      <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-3 sm:p-4 flex flex-col md:flex-row gap-3 items-center shadow-xs">
        <div className="relative flex-1 w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tickets, units, or client requests..."
            className="w-full pl-9 pr-4 py-2 border border-[#1A1A1A]/15 bg-[#F5F2EB] text-xs text-[#1A1A1A] placeholder:text-[#888] focus:outline-none focus:border-[#1A1A1A]"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-[#1A1A1A]/15 bg-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] min-w-[120px] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
          >
            <option value="All">Status: All</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Assigned">Assigned</option>
            <option value="Resolved">Resolved</option>
            <option value="Requested">Requested</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 border border-[#1A1A1A]/15 bg-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] min-w-[120px] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
          >
            <option value="All">Priority: All</option>
            <option value="High">High</option>
            <option value="Standard">Standard</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          {(searchQuery || statusFilter !== 'All' || priorityFilter !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('All');
                setPriorityFilter('All');
              }}
              className="px-3 py-2 text-[10px] uppercase tracking-wider font-bold text-[#9E472A] hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Grid: Bento Style Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Maintenance Property Issues */}
        {(activeTab === 'all' || activeTab === 'maintenance') &&
          filteredIssues.map((issue) => {
            const isHigh = issue.priority === 'High';
            const isResolved = issue.status === 'Resolved';

            return (
              <div
                key={issue.id}
                onClick={() => onViewIssueDetails(issue)}
                className={`bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 flex flex-col gap-3 shadow-xs hover:border-[#1A1A1A]/30 transition-all relative overflow-hidden group cursor-pointer ${
                  isResolved ? 'opacity-70' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="font-mono text-[11px] text-[#1A1A1A]/60 font-bold">{issue.code}</div>
                  <div className="flex gap-1.5">
                    <span
                      className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold border flex items-center gap-1 ${
                        isHigh
                          ? 'bg-[#9E472A]/10 text-[#9E472A] border-[#9E472A]/30'
                          : issue.priority === 'Medium'
                          ? 'bg-[#F5F2EB] text-[#1A1A1A] border-[#1A1A1A]/15'
                          : 'bg-[#F5F2EB] text-[#777] border-[#1A1A1A]/10'
                      }`}
                    >
                      {isHigh && <span className="material-symbols-outlined text-[12px]">warning</span>}
                      {issue.priority}
                    </span>

                    <span
                      className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold border ${
                        issue.status === 'In Progress'
                          ? 'bg-[#1A1A1A] text-[#F9F7F2] border-[#1A1A1A]'
                          : issue.status === 'Resolved'
                          ? 'bg-[#2D5A3B]/10 text-[#2D5A3B] border-[#2D5A3B]/30'
                          : 'bg-[#F5F2EB] text-[#1A1A1A] border-[#1A1A1A]/15'
                      }`}
                    >
                      {issue.status}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif italic text-lg text-[#1A1A1A] mb-1 leading-snug group-hover:text-[#333] transition-colors">
                    {issue.title}
                  </h3>
                  <p className="text-xs text-[#555] flex items-center gap-1 font-light">
                    <span className="material-symbols-outlined text-[15px] text-[#1A1A1A]/50">location_on</span>
                    <span>{issue.property}, {issue.unit}</span>
                  </p>
                  {issue.description && (
                    <p className="text-xs text-[#666] mt-2 line-clamp-2 font-light">
                      {issue.description}
                    </p>
                  )}
                </div>

                <div className="mt-auto pt-3.5 border-t border-[#1A1A1A]/10 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    {issue.assignedTo ? (
                      <div className="flex items-center gap-1.5">
                        <img
                          src={issue.assignedAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_r1yuRDPiA8WNmU_leGM355dUmFZDpFd3IqC-mjaDN6tRkCFSp6_NAYmn2P-5M2QA9w4Y2kXlVfQEweS1vS3XcSJHC9OzBmefZTPRmJb_rAHNxRq0sUqO-7EaPuXK5PsuXM-h7KROBDAbq_sZsghezIIJZm_LL0qLeFYm42JmzA8yUBLdWwdnMroTl2MUzwMSQEfueO8dEKjo6SeAXZTN4UG9ufQ3zlrU-14cJLCewI3W-tlVvvqC'}
                          alt={issue.assignedTo}
                          className="w-5 h-5 object-cover border border-[#1A1A1A]/20"
                        />
                        <span className="font-medium text-[#1A1A1A] text-xs">{issue.assignedTo}</span>
                      </div>
                    ) : (
                      <span className="text-[#888] italic text-[11px]">Unassigned</span>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewIssueDetails(issue);
                    }}
                    className="text-[#1A1A1A] font-bold text-[10px] uppercase tracking-widest hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Inspect</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            );
          })}

        {/* Vehicle Service Jobs */}
        {(activeTab === 'all' || activeTab === 'vehicle') &&
          filteredJobs.map((job) => {
            const isHigh = job.priority === 'High';

            return (
              <div
                key={job.id}
                className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 flex flex-col gap-3 shadow-xs hover:border-[#1A1A1A]/30 transition-all relative overflow-hidden group"
              >
                <div className="flex justify-between items-start">
                  <div className="font-mono text-[11px] text-[#1A1A1A]/60 font-bold">{job.jobCode}</div>
                  <div className="flex gap-1.5">
                    <span
                      className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold border ${
                        isHigh ? 'bg-[#9E472A]/10 text-[#9E472A] border-[#9E472A]/30' : 'bg-[#F5F2EB] text-[#1A1A1A] border-[#1A1A1A]/15'
                      }`}
                    >
                      {job.priority}
                    </span>
                    <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold bg-[#F5F2EB] text-[#1A1A1A] border border-[#1A1A1A]/15">
                      {job.status}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif italic text-lg text-[#1A1A1A] mb-1">{job.customer.name}</h3>
                  <p className="text-xs text-[#555] flex items-center gap-1 font-light">
                    <span className="material-symbols-outlined text-[15px] text-[#1A1A1A]/60">
                      {job.serviceType.includes('Bike') ? 'two_wheeler' : 'directions_car'}
                    </span>
                    <span>{job.serviceType} • {job.vehicleModel}</span>
                  </p>
                  <p className="text-xs text-[#1A1A1A] mt-2 font-light">
                    <span className="font-bold text-[#1A1A1A]">Diagnosis:</span> {job.issue}
                  </p>
                </div>

                <div className="bg-[#F5F2EB] p-2.5 border border-[#1A1A1A]/10 flex justify-between text-[11px] font-mono text-[#555]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#1A1A1A]/60">near_me</span>
                    {job.location.distance}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#B87B18]">schedule</span>
                    {job.location.eta}
                  </span>
                </div>

                <div className="mt-auto pt-2 flex gap-2">
                  <button
                    onClick={() => onViewJobDetails(job)}
                    className="flex-1 py-2 border border-[#1A1A1A]/30 text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/5 transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => onAcceptServiceJob(job)}
                    className="flex-1 py-2 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors shadow-xs cursor-pointer"
                  >
                    Accept
                  </button>
                </div>
              </div>
            );
          })}
      </div>

      {/* Pagination Bar */}
      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="w-8 h-8 border border-[#1A1A1A]/20 bg-[#FFFFFF] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5F2EB] disabled:opacity-40 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">chevron_left</span>
        </button>
        <button
          onClick={() => setCurrentPage(1)}
          className={`w-8 h-8 text-xs font-mono font-bold cursor-pointer ${
            currentPage === 1 ? 'bg-[#1A1A1A] text-[#F9F7F2]' : 'border border-[#1A1A1A]/20 bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#F5F2EB]'
          }`}
        >
          1
        </button>
        <button
          onClick={() => setCurrentPage(2)}
          className={`w-8 h-8 text-xs font-mono font-bold cursor-pointer ${
            currentPage === 2 ? 'bg-[#1A1A1A] text-[#F9F7F2]' : 'border border-[#1A1A1A]/20 bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#F5F2EB]'
          }`}
        >
          2
        </button>
        <button
          onClick={() => setCurrentPage(3)}
          className={`w-8 h-8 text-xs font-mono font-bold cursor-pointer ${
            currentPage === 3 ? 'bg-[#1A1A1A] text-[#F9F7F2]' : 'border border-[#1A1A1A]/20 bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#F5F2EB]'
          }`}
        >
          3
        </button>
        <button
          onClick={() => setCurrentPage((p) => Math.min(3, p + 1))}
          disabled={currentPage === 3}
          className="w-8 h-8 border border-[#1A1A1A]/20 bg-[#FFFFFF] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5F2EB] disabled:opacity-40 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">chevron_right</span>
        </button>
      </div>
    </div>
  );
};
