import React, { useState } from 'react';
import { ProStatus, ServiceJob, NavigationTab } from '../types';
import { PRO_PROFILE } from '../data/mockData';

interface DashboardViewProps {
  proStatus: ProStatus;
  onChangeProStatus: (status: ProStatus) => void;
  nearbyRequests: ServiceJob[];
  onAcceptJob: (job: ServiceJob) => void;
  onViewJobDetails: (job: ServiceJob) => void;
  onNavigateTab: (tab: NavigationTab) => void;
  activeJob: ServiceJob;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  proStatus,
  onChangeProStatus,
  nearbyRequests,
  onAcceptJob,
  onViewJobDetails,
  onNavigateTab,
  activeJob
}) => {
  const [selectedMapMarker, setSelectedMapMarker] = useState<string | null>('job-1');
  const [mapZoom, setMapZoom] = useState<number>(14);

  return (
    <div id="dashboard-view" className="flex flex-col gap-6 max-w-[1440px] mx-auto w-full">
      {/* Header Section with Editorial Greeting & Status Switcher */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-[#1A1A1A]/10">
        <div>
          <div className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/50 mb-1">
            Dispatch Edition • Field Overview
          </div>
          <h2 className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] tracking-tight leading-none">
            Good morning, {PRO_PROFILE.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#555] font-light mt-1.5">
            Operational briefing and dispatch routing for today's field service queue.
          </p>
        </div>

        {/* Availability Toggle Box */}
        <div className="bg-[#FFFFFF] p-2.5 rounded-none sm:rounded-sm border border-[#1A1A1A]/10 flex items-center gap-3 shrink-0 shadow-xs">
          <div className="flex flex-col pr-3 border-r border-[#1A1A1A]/10">
            <span className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Status</span>
            <span className="text-xs font-serif italic font-bold text-[#1A1A1A]">
              {proStatus}
            </span>
          </div>

          <div className="flex bg-[#F5F2EB] p-0.5 rounded-none sm:rounded-sm relative border border-[#1A1A1A]/10">
            <button
              id="status-btn-online"
              onClick={() => onChangeProStatus('Online')}
              className={`px-3 py-1 rounded-none sm:rounded-xs text-[10px] uppercase tracking-wider font-bold transition-all duration-150 relative z-10 cursor-pointer ${
                proStatus === 'Online'
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] shadow-xs'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              Online
            </button>
            <button
              id="status-btn-busy"
              onClick={() => onChangeProStatus('Busy')}
              className={`px-3 py-1 rounded-none sm:rounded-xs text-[10px] uppercase tracking-wider font-bold transition-all duration-150 relative z-10 cursor-pointer ${
                proStatus === 'Busy'
                  ? 'bg-[#B87B18] text-white shadow-xs'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              Busy
            </button>
            <button
              id="status-btn-offline"
              onClick={() => onChangeProStatus('Offline')}
              className={`px-3 py-1 rounded-none sm:rounded-xs text-[10px] uppercase tracking-wider font-bold transition-all duration-150 relative z-10 cursor-pointer ${
                proStatus === 'Offline'
                  ? 'bg-[#555] text-white shadow-xs'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              Offline
            </button>
          </div>
        </div>
      </section>

      {/* KPI Cards Grid (Editorial Aesthetic) */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Today's Requests */}
        <div
          onClick={() => onNavigateTab('nearby')}
          className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/10 flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all cursor-pointer group shadow-xs"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">
              Queue
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#1A1A1A]/40 group-hover:text-[#1A1A1A] transition-colors">
              list_alt
            </span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-medium">Today's Requests</p>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A] mt-0.5">{PRO_PROFILE.todayStats.requests}</p>
          </div>
        </div>

        {/* Active Jobs */}
        <div
          onClick={() => onNavigateTab('active-job')}
          className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/10 flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all cursor-pointer group shadow-xs"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">
              In Transit
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#1A1A1A]/40 group-hover:text-[#1A1A1A] transition-colors">
              build
            </span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-medium">Active Jobs</p>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A] mt-0.5">{PRO_PROFILE.todayStats.activeJobs}</p>
          </div>
        </div>

        {/* Completed Jobs */}
        <div
          onClick={() => onNavigateTab('history')}
          className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/10 flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all cursor-pointer group shadow-xs"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">
              Fulfilled
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#1A1A1A]/40 group-hover:text-[#1A1A1A] transition-colors">
              task_alt
            </span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-medium">Completed Jobs</p>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A] mt-0.5">{PRO_PROFILE.todayStats.completedJobs}</p>
          </div>
        </div>

        {/* Today's Earnings */}
        <div
          onClick={() => onNavigateTab('earnings')}
          className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/10 flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all cursor-pointer group col-span-2 sm:col-span-1 shadow-xs"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">
              Revenue
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#2D5A3B]">
              currency_rupee
            </span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-medium">Today's Earnings</p>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#2D5A3B] mt-0.5">₹{PRO_PROFILE.todayStats.earningsToday.toLocaleString()}</p>
          </div>
        </div>

        {/* Average Rating */}
        <div
          onClick={() => onNavigateTab('profile')}
          className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/10 flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all cursor-pointer group col-span-2 sm:col-span-2 lg:col-span-1 shadow-xs"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">
              Quality
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#B87B18]">
              star
            </span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-medium">Average Rating</p>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A] mt-0.5">{PRO_PROFILE.todayStats.ratingToday} ★</p>
          </div>
        </div>
      </section>

      {/* Main Grid: Live Area Map & Nearby Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Map & Active Context */}
        <section className="lg:col-span-7 xl:col-span-8 bg-[#FFFFFF] border border-[#1A1A1A]/10 flex flex-col overflow-hidden min-h-[460px] relative shadow-xs">
          {/* Map Header Overlay */}
          <div className="p-3.5 sm:p-4 border-b border-[#1A1A1A]/10 flex justify-between items-center bg-[#FFFFFF] z-10">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#1A1A1A] text-[18px]">map</span>
              <h3 className="font-serif italic text-base text-[#1A1A1A]">Live Fleet & Area Map</h3>
              <span className="text-[9px] uppercase tracking-widest bg-[#2D5A3B]/10 text-[#2D5A3B] border border-[#2D5A3B]/20 font-bold px-2 py-0.5 rounded-none sm:rounded-xs">
                GPS Active
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setMapZoom((prev) => Math.min(prev + 1, 18))}
                className="w-7 h-7 bg-[#F5F2EB] border border-[#1A1A1A]/15 hover:bg-[#EAE5D8] text-[#1A1A1A] flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                title="Zoom in"
              >
                +
              </button>
              <button
                onClick={() => setMapZoom((prev) => Math.max(prev - 1, 10))}
                className="w-7 h-7 bg-[#F5F2EB] border border-[#1A1A1A]/15 hover:bg-[#EAE5D8] text-[#1A1A1A] flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                title="Zoom out"
              >
                −
              </button>
              <button
                onClick={() => onNavigateTab('active-job')}
                className="px-3 py-1.5 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors flex items-center gap-1.5 ml-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">navigation</span>
                <span>Track Route</span>
              </button>
            </div>
          </div>

          {/* Interactive Map Visual Stage */}
          <div
            className="flex-1 w-full h-full min-h-[400px] relative bg-cover bg-center overflow-hidden"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCpyXnBs5OsNTshyn-o_A3X8Sa-twV7XyHq_CBVcvxqkCHRK11fofnzeqVhOR02sGGqlQ_M3XdONG_Lb7NHIDiMxrAWa24OiJvUZY6R97JcrLEC4hibeLJBqD5a_knSPFvIVexzQtspiHKO1cEzlqZ4KIKeo1E_TBOzd9hUN4f7AEmIDbVPLmSd9l863awmM2Ws0ywBz7xB5iZcIx4_e2Zse56Nq5l7PBRTWSaIWWfrRXEezkg_p73V')`,
            }}
          >
            {/* Subtle Map Paper Tint */}
            <div className="absolute inset-0 bg-[#F9F7F2]/10 pointer-events-none" />

            {/* Pulsing Service Pro Location Marker (Mahipal) */}
            <div
              className="absolute top-[48%] left-[45%] -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedMapMarker('pro')}
            >
              <div className="relative">
                <span className="absolute -inset-2 rounded-full bg-[#1A1A1A]/20 animate-ping" />
                <div className="w-9 h-9 bg-[#1A1A1A] text-[#F9F7F2] border border-white shadow-xl flex items-center justify-center font-bold text-xs">
                  <span className="material-symbols-outlined text-[18px]">two_wheeler</span>
                </div>
              </div>
              <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 whitespace-nowrap shadow-md">
                You (Mahipal)
              </div>
            </div>

            {/* Nearby Request Marker 1 (Rahul Sharma - High Priority) */}
            <div
              className="absolute top-[32%] left-[34%] -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => {
                setSelectedMapMarker('job-1');
                onViewJobDetails(nearbyRequests[0]);
              }}
            >
              <div className="relative">
                <span className="absolute -inset-2 rounded-full bg-[#9E472A]/30 animate-ping" />
                <div className="w-8 h-8 bg-[#9E472A] text-white border border-white shadow-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px]">priority_high</span>
                </div>
              </div>
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white text-[#1A1A1A] text-[10px] font-mono font-bold px-2 py-0.5 border border-[#1A1A1A]/20 shadow-md whitespace-nowrap">
                Rahul • 2.4 km
              </div>
            </div>

            {/* Nearby Request Marker 2 (Amit Patel) */}
            <div
              className="absolute top-[64%] left-[68%] -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => {
                setSelectedMapMarker('job-2');
                onViewJobDetails(nearbyRequests[1]);
              }}
            >
              <div className="w-8 h-8 bg-[#1A1A1A] text-white border border-white shadow-md flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]">directions_car</span>
              </div>
              <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-white text-[#1A1A1A] text-[10px] font-mono px-2 py-0.5 border border-[#1A1A1A]/20 shadow-md whitespace-nowrap">
                Amit • 3.1 km
              </div>
            </div>

            {/* Bottom Floating Info Pill */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#FFFFFF]/95 backdrop-blur-md p-3 border border-[#1A1A1A]/10 shadow-lg flex items-center justify-between z-20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F5F2EB] border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A] shrink-0 font-mono font-bold text-xs">
                  GPS
                </div>
                <div>
                  <p className="text-xs font-serif italic text-[#1A1A1A]">Active Navigation Route</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-mono">Target: {activeJob.customer.name} ({activeJob.location.area})</p>
                </div>
              </div>
              <button
                onClick={() => onNavigateTab('active-job')}
                className="px-3 py-1.5 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Track</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right 4-5 Cols: Nearby Requests List */}
        <section className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4">
          <div className="flex justify-between items-baseline pb-1 border-b border-[#1A1A1A]/10">
            <div>
              <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50">Dispatch</div>
              <h3 className="font-serif italic text-xl text-[#1A1A1A]">Nearby Requests</h3>
            </div>
            <button
              onClick={() => onNavigateTab('nearby')}
              className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:underline cursor-pointer"
            >
              View Queue ({nearbyRequests.length})
            </button>
          </div>

          <div className="flex flex-col gap-3.5">
            {nearbyRequests.slice(0, 2).map((job) => {
              const isHigh = job.priority === 'High';
              return (
                <div
                  key={job.id}
                  className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/10 shadow-xs hover:border-[#1A1A1A]/30 transition-all relative overflow-hidden group"
                >
                  {/* Left accent priority hairline */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 ${
                      isHigh ? 'bg-[#9E472A]' : 'bg-[#1A1A1A]'
                    }`}
                  />

                  <div className="flex justify-between items-start mb-2 pl-2">
                    <div>
                      <h4 className="font-serif italic text-base text-[#1A1A1A]">{job.customer.name}</h4>
                      <p className="text-xs text-[#555] flex items-center gap-1.5 mt-0.5">
                        <span className="material-symbols-outlined text-[14px] text-[#1A1A1A]/60">
                          {job.serviceType.includes('Bike') ? 'two_wheeler' : 'directions_car'}
                        </span>
                        <span>{job.serviceType}</span>
                        <span className="text-[#1A1A1A]/20">•</span>
                        <span className="text-[#1A1A1A]/60 font-mono text-[11px]">{job.vehicleModel}</span>
                      </p>
                    </div>
                    <span
                      className={`text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 border ${
                        isHigh
                          ? 'bg-[#9E472A]/10 text-[#9E472A] border-[#9E472A]/30'
                          : 'bg-[#F5F2EB] text-[#1A1A1A] border-[#1A1A1A]/15'
                      }`}
                    >
                      {job.priority}
                    </span>
                  </div>

                  <div className="pl-2 mb-3">
                    <p className="text-xs text-[#1A1A1A] mb-2 font-light">
                      <span className="font-bold text-[#1A1A1A]">Diagnosis:</span> {job.issue}
                    </p>
                    <div className="flex items-center gap-4 text-[11px] font-mono text-[#555] bg-[#F5F2EB] p-2 border border-[#1A1A1A]/10">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-[#1A1A1A]/60">near_me</span>
                        {job.location.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-[#B87B18]">schedule</span>
                        {job.location.eta}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 pl-2">
                    <button
                      id={`btn-view-${job.id}`}
                      onClick={() => onViewJobDetails(job)}
                      className="flex-1 bg-transparent border border-[#1A1A1A]/30 text-[#1A1A1A] text-[10px] uppercase tracking-widest py-2 hover:bg-[#1A1A1A]/5 transition-colors font-bold cursor-pointer"
                    >
                      Inspect
                    </button>
                    <button
                      id={`btn-accept-${job.id}`}
                      onClick={() => onAcceptJob(job)}
                      className="flex-1 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] uppercase tracking-widest py-2 hover:bg-[#333] transition-colors font-bold flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                    >
                      <span>Accept</span>
                      <span className="material-symbols-outlined text-[13px]">check</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Section: Today's Tasks & Activity Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
        {/* Today's Tasks Card */}
        <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-baseline mb-3 pb-2 border-b border-[#1A1A1A]/10">
              <h3 className="font-serif italic text-lg text-[#1A1A1A]">Scheduled Field Inspection</h3>
              <span className="text-[11px] font-mono text-[#1A1A1A]/60 font-bold">10:00 AM IST</span>
            </div>
            <div className="bg-[#F5F2EB] p-3.5 border border-[#1A1A1A]/10">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-serif italic text-sm text-[#1A1A1A]">Boiler & Radiator Pressure Check</h4>
                  <p className="text-xs text-[#555] mt-0.5 font-light">Sunrise Residency • Bldg A, Basement Mechanical Room</p>
                </div>
                <span className="text-[9px] uppercase tracking-wider bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] font-bold px-2 py-0.5">
                  Scheduled
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2.5 mt-4">
            <button
              onClick={() => onNavigateTab('active-job')}
              className="flex-1 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] uppercase tracking-widest font-bold py-2.5 px-3 hover:bg-[#333] transition-colors cursor-pointer"
            >
              Start Inspection
            </button>
            <button
              onClick={() => onNavigateTab('messages')}
              className="flex-1 bg-transparent border border-[#1A1A1A]/30 text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold py-2.5 px-3 hover:bg-[#1A1A1A]/5 transition-colors cursor-pointer"
            >
              Contact Facility
            </button>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 p-5 shadow-xs">
          <div className="flex justify-between items-baseline mb-3 pb-2 border-b border-[#1A1A1A]/10">
            <h3 className="font-serif italic text-lg text-[#1A1A1A]">Recent Activity & Dispatch Log</h3>
            <button onClick={() => onNavigateTab('history')} className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:underline cursor-pointer">
              Archive
            </button>
          </div>
          <div className="relative pl-5 border-l border-[#1A1A1A]/15 space-y-4 text-xs">
            <div className="relative">
              <div className="absolute -left-[25px] top-1 w-2.5 h-2.5 bg-[#1A1A1A] rounded-full ring-4 ring-[#FFFFFF]" />
              <p className="font-medium text-[#1A1A1A]">
                Status updated to <span className="font-bold font-serif italic text-sm">On The Way</span>
              </p>
              <p className="text-[10px] font-mono text-[#777] mt-0.5">JOB-8942-XQ (Rahul Sharma) • 5 mins ago</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[25px] top-1 w-2.5 h-2.5 bg-[#2D5A3B] rounded-full ring-4 ring-[#FFFFFF]" />
              <p className="font-medium text-[#1A1A1A]">
                Repair verified & received <span className="font-mono font-bold text-[#2D5A3B]">₹1,250</span>
              </p>
              <p className="text-[10px] font-mono text-[#777] mt-0.5">JOB-8921 (Rajiv Kumar) • 1 hour ago</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[25px] top-1 w-2.5 h-2.5 bg-[#8A857A] rounded-full ring-4 ring-[#FFFFFF]" />
              <p className="font-medium text-[#555]">
                New ticket inquiry logged for AC compressor calibration
              </p>
              <p className="text-[10px] font-mono text-[#888] mt-0.5">ISS-1024 • 2 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
