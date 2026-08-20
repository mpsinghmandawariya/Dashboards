import React, { useState } from 'react';
import { ServiceHistoryItem } from '../types';
import { WEEKLY_EARNINGS_SERIES, PRO_PROFILE } from '../data/mockData';

interface EarningsViewProps {
  historyItems: ServiceHistoryItem[];
  onOpenJobDetail: (jobId: string) => void;
}

export const EarningsView: React.FC<EarningsViewProps> = ({
  historyItems,
  onOpenJobDetail
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('All Statuses');
  const [activeTimeframe, setActiveTimeframe] = useState<'This Month' | 'This Week' | 'Today'>('This Month');
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(6);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredHistory = historyItems.filter((item) => {
    if (selectedStatus === 'All Statuses') return true;
    return item.status === selectedStatus;
  });

  const pageSize = 4;
  const totalPages = Math.ceil(filteredHistory.length / pageSize) || 1;
  const paginatedItems = filteredHistory.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleExport = () => {
    // Generate simple CSV download
    const headers = ['Job ID', 'Customer', 'Service', 'Location', 'Date', 'Status', 'Earnings (INR)'];
    const rows = historyItems.map((h) => [
      h.jobId,
      h.customer,
      h.service,
      h.location,
      h.date,
      h.status,
      h.earnings
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `mechanic_pro_earnings_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportNotice('Earnings report CSV successfully generated and downloaded.');
    setTimeout(() => setExportNotice(null), 3500);
  };

  // Calculations for interactive SVG chart
  const maxAmount = 7000;
  const svgWidth = 800;
  const svgHeight = 240;
  const paddingX = 40;
  const paddingY = 30;

  const points = WEEKLY_EARNINGS_SERIES.map((item, index) => {
    const x = paddingX + (index / (WEEKLY_EARNINGS_SERIES.length - 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - (item.amount / maxAmount) * (svgHeight - paddingY * 2);
    return { x, y, ...item };
  });

  // Generate smooth SVG curve path
  const pathD = points.reduce((acc, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const prev = points[index - 1];
    const cpX1 = prev.x + (point.x - prev.x) / 2;
    const cpY1 = prev.y;
    const cpX2 = prev.x + (point.x - prev.x) / 2;
    const cpY2 = point.y;
    return `${acc} C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${point.x} ${point.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${svgHeight - paddingY} L ${points[0].x} ${svgHeight - paddingY} Z`;

  return (
    <div id="earnings-view" className="flex flex-col gap-6 max-w-[1440px] mx-auto w-full">
      {/* Header & Export controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-[#1A1A1A]/10">
        <div>
          <div className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/50 mb-1">
            Financial Ledger & Settlement
          </div>
          <h2 className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] tracking-tight">
            Earnings & Service History
          </h2>
          <p className="text-xs sm:text-sm text-[#555] mt-1 font-light">
            Performance summary, revenue tracking, and complete historical service registry.
          </p>
        </div>

        <div className="flex gap-2.5 shrink-0">
          <button
            id="btn-timeframe"
            onClick={() => {
              const next = activeTimeframe === 'This Month' ? 'This Week' : activeTimeframe === 'This Week' ? 'Today' : 'This Month';
              setActiveTimeframe(next);
            }}
            className="px-3.5 py-2 bg-[#FFFFFF] border border-[#1A1A1A]/20 text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider hover:bg-[#F5F2EB] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px] text-[#1A1A1A]/60">calendar_today</span>
            <span>{activeTimeframe}</span>
          </button>

          <button
            id="btn-export"
            onClick={handleExport}
            className="px-4 py-2 bg-[#1A1A1A] text-[#F9F7F2] text-[10px] font-bold uppercase tracking-wider hover:bg-[#333] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">download</span>
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Export Notice */}
      {exportNotice && (
        <div className="bg-[#1A1A1A] text-[#F9F7F2] text-xs px-4 py-3 border border-white/10 flex items-center justify-between animate-fade-in shadow-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-[#52B788]">check_circle</span>
            <span>{exportNotice}</span>
          </div>
          <button onClick={() => setExportNotice(null)} className="text-[#F9F7F2]/60 hover:text-white font-bold cursor-pointer">
            ✕
          </button>
        </div>
      )}

      {/* Metrics Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Earnings */}
        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/10 shadow-xs relative overflow-hidden group">
          <p className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-[0.2em] mb-2 font-mono">
            Today's Net
          </p>
          <h3 className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A]">
            ₹{PRO_PROFILE.todayStats.earningsToday.toLocaleString()}
          </h3>
          <div className="flex items-center gap-1 mt-3 text-[#2D5A3B] bg-[#2D5A3B]/10 w-fit px-2 py-0.5 border border-[#2D5A3B]/20 text-[10px] font-mono font-bold">
            <span className="material-symbols-outlined text-[13px]">trending_up</span>
            <span>+12% vs previous</span>
          </div>
        </div>

        {/* This Week */}
        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/10 shadow-xs relative overflow-hidden group">
          <p className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-[0.2em] mb-2 font-mono">
            Current Week
          </p>
          <h3 className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A]">
            ₹28,400
          </h3>
          <div className="flex items-center gap-1 mt-3 text-[#2D5A3B] bg-[#2D5A3B]/10 w-fit px-2 py-0.5 border border-[#2D5A3B]/20 text-[10px] font-mono font-bold">
            <span className="material-symbols-outlined text-[13px]">trending_up</span>
            <span>+5% vs last week</span>
          </div>
        </div>

        {/* This Month */}
        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/10 shadow-xs relative overflow-hidden group">
          <p className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-[0.2em] mb-2 font-mono">
            Month to Date
          </p>
          <h3 className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A]">
            ₹{PRO_PROFILE.monthlyStats.earnings.toLocaleString()}
          </h3>
          <div className="flex items-center gap-1 mt-3 text-[#9E472A] bg-[#9E472A]/10 w-fit px-2 py-0.5 border border-[#9E472A]/20 text-[10px] font-mono font-bold">
            <span className="material-symbols-outlined text-[13px]">trending_down</span>
            <span>-2% vs target</span>
          </div>
        </div>

        {/* Completed Jobs Target */}
        <div className="bg-[#1A1A1A] p-5 border border-[#1A1A1A] shadow-xs text-[#F9F7F2] relative overflow-hidden">
          <p className="text-[9px] font-bold text-[#F9F7F2]/60 uppercase tracking-[0.2em] mb-2 font-mono">
            Service Quota
          </p>
          <h3 className="font-serif italic text-2xl sm:text-3xl text-[#F9F7F2]">
            {PRO_PROFILE.monthlyStats.completedJobs} <span className="text-sm font-sans font-light text-[#F9F7F2]/60">/ {PRO_PROFILE.monthlyStats.targetJobs}</span>
          </h3>
          <div className="w-full bg-white/20 h-1 mt-3 overflow-hidden">
            <div
              className="bg-[#52B788] h-full transition-all duration-500"
              style={{ width: `${(PRO_PROFILE.monthlyStats.completedJobs / PRO_PROFILE.monthlyStats.targetJobs) * 100}%` }}
            />
          </div>
          <p className="text-[10px] font-mono text-[#F9F7F2]/60 mt-1.5">
            {Math.round((PRO_PROFILE.monthlyStats.completedJobs / PRO_PROFILE.monthlyStats.targetJobs) * 100)}% monthly quota reached
          </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-[#FFFFFF] p-5 sm:p-6 border border-[#1A1A1A]/10 shadow-xs">
        <div className="flex justify-between items-baseline mb-4 pb-2 border-b border-[#1A1A1A]/10">
          <div>
            <h3 className="font-serif italic text-lg text-[#1A1A1A]">Daily Revenue Velocity</h3>
            <p className="text-xs text-[#666] font-light">Dispatched telemetry revenue per business day</p>
          </div>
          {hoveredDayIndex !== null && (
            <div className="bg-[#1A1A1A] text-[#F9F7F2] px-3 py-1 text-xs font-mono font-bold shadow-xs border border-white/10">
              {WEEKLY_EARNINGS_SERIES[hoveredDayIndex].day}: ₹{WEEKLY_EARNINGS_SERIES[hoveredDayIndex].amount.toLocaleString()} ({WEEKLY_EARNINGS_SERIES[hoveredDayIndex].jobs} orders)
            </div>
          )}
        </div>

        {/* Responsive Interactive SVG Line Chart */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[640px] h-[240px] relative">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1A1A1A" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0, 2000, 4000, 6000].map((val) => {
                const y = svgHeight - paddingY - (val / maxAmount) * (svgHeight - paddingY * 2);
                return (
                  <g key={val}>
                    <line
                      x1={paddingX}
                      y1={y}
                      x2={svgWidth - paddingX}
                      y2={y}
                      stroke="#1A1A1A"
                      strokeOpacity="0.08"
                      strokeDasharray="2 2"
                      strokeWidth="1"
                    />
                    <text
                      x={paddingX - 10}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="9"
                      fill="#888"
                      fontFamily="monospace"
                    >
                      ₹{val}
                    </text>
                  </g>
                );
              })}

              {/* Area Gradient */}
              <path d={areaD} fill="url(#chartGradient)" />

              {/* Trend Line */}
              <path d={pathD} fill="none" stroke="#1A1A1A" strokeWidth="2" />

              {/* Data Points */}
              {points.map((pt, idx) => {
                const isHovered = hoveredDayIndex === idx;
                return (
                  <g
                    key={pt.day}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredDayIndex(idx)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 6 : 3.5}
                      fill="#FFFFFF"
                      stroke="#1A1A1A"
                      strokeWidth={isHovered ? 3 : 1.5}
                      className="transition-all duration-150"
                    />
                    {/* X-axis Day labels */}
                    <text
                      x={pt.x}
                      y={svgHeight - 8}
                      textAnchor="middle"
                      fontSize="10"
                      fill={isHovered ? '#1A1A1A' : '#777'}
                      fontWeight={isHovered ? 'bold' : 'normal'}
                      fontFamily="monospace"
                    >
                      {pt.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Service History Table */}
      <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 shadow-xs overflow-hidden flex flex-col">
        <div className="p-4 sm:p-5 border-b border-[#1A1A1A]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-[#FFFFFF]">
          <div>
            <h3 className="font-serif italic text-lg text-[#1A1A1A]">Historical Work Orders</h3>
            <p className="text-xs text-[#666] font-light">Completed maintenance logs and customer review records</p>
          </div>

          <div className="relative w-full sm:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 border border-[#1A1A1A]/20 bg-[#F5F2EB] text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] w-full sm:w-44 cursor-pointer"
            >
              <option value="All Statuses">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F5F2EB] border-b border-[#1A1A1A]/10 text-[#1A1A1A]/60 uppercase tracking-widest text-[9px] font-mono font-bold">
                <th className="py-3 px-4">Ticket</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4 text-right">Settlement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]/10 font-light">
              {paginatedItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#888] italic">
                    No service records found for the selected filter.
                  </td>
                </tr>
              ) : (
                paginatedItems.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onOpenJobDetail(item.jobId)}
                    className="hover:bg-[#F5F2EB] transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-[#1A1A1A]/70 group-hover:text-[#1A1A1A]">
                      {item.jobId}
                    </td>
                    <td className="py-3.5 px-4 font-serif italic text-sm font-bold text-[#1A1A1A]">
                      {item.customer}
                    </td>
                    <td className="py-3.5 px-4 text-[#444]">
                      {item.service}
                    </td>
                    <td className="py-3.5 px-4 text-[#666]">
                      {item.location}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#666]">
                      {item.date}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                          item.status === 'Completed'
                            ? 'bg-[#2D5A3B]/10 text-[#2D5A3B] border-[#2D5A3B]/30'
                            : item.status === 'Pending'
                            ? 'bg-[#F5F2EB] text-[#1A1A1A] border-[#1A1A1A]/20'
                            : 'bg-[#9E472A]/10 text-[#9E472A] border-[#9E472A]/30'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {item.rating ? (
                        <div className="flex items-center text-[#B87B18]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className="material-symbols-outlined text-[13px]"
                              style={{ fontVariationSettings: i < Math.floor(item.rating || 5) ? "'FILL' 1" : "'FILL' 0" }}
                            >
                              star
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[#888] italic text-[11px]">Pending</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-right text-[#1A1A1A]">
                      ₹{item.earnings.toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="p-3.5 border-t border-[#1A1A1A]/10 bg-[#FFFFFF] flex justify-between items-center text-xs font-mono text-[#666]">
          <span>
            Records {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredHistory.length)} of {filteredHistory.length}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 border border-[#1A1A1A]/20 hover:bg-[#F5F2EB] disabled:opacity-30 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 border border-[#1A1A1A]/20 hover:bg-[#F5F2EB] disabled:opacity-30 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
