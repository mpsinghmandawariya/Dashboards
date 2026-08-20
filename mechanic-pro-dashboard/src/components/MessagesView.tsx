import React, { useState, useRef, useEffect } from 'react';
import { Conversation, AlertNotification, ChatMessage } from '../types';
import { PRO_PROFILE } from '../data/mockData';

interface MessagesViewProps {
  conversations: Conversation[];
  activeChatId: string;
  onSelectChat: (id: string) => void;
  onSendMessage: (chatId: string, text: string, estimateCard?: any) => void;
  alerts: AlertNotification[];
  onClearAlerts: () => void;
  onOpenJobDetails: (jobCode: string) => void;
}

export const MessagesView: React.FC<MessagesViewProps> = ({
  conversations,
  activeChatId,
  onSelectChat,
  onSendMessage,
  alerts,
  onClearAlerts,
  onOpenJobDetails
}) => {
  const [inputText, setInputText] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [showEstimateBuilder, setShowEstimateBuilder] = useState(false);
  const [estimateAmount, setEstimateAmount] = useState('1850');
  const [estimateTitle, setEstimateTitle] = useState('Timing Chain + Brake Calibration');
  const [estimateTime, setEstimateTime] = useState('Est. time: 2 hours');
  const [attachAlert, setAttachAlert] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation =
    conversations.find((c) => c.id === activeChatId) || conversations[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() && !showEstimateBuilder) return;

    if (showEstimateBuilder) {
      onSendMessage(activeConversation.id, inputText || 'Here is the formal repair estimate:', {
        amount: Number(estimateAmount) || 1850,
        title: estimateTitle,
        estTime: estimateTime,
        status: 'pending'
      });
      setShowEstimateBuilder(false);
      setInputText('');
      return;
    }

    onSendMessage(activeConversation.id, inputText.trim());
    setInputText('');
  };

  const handleAttachClick = () => {
    setAttachAlert('Photo / Work receipt attachment selected');
    setTimeout(() => setAttachAlert(null), 2500);
  };

  const filteredChats = conversations.filter(
    (c) =>
      c.partnerName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(filterQuery.toLowerCase()) ||
      c.partnerRole.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div id="messages-view" className="max-w-[1440px] mx-auto w-full h-[calc(100vh-140px)] min-h-[620px] flex flex-col">
      {attachAlert && (
        <div className="mb-2 bg-[#1A1A1A] text-[#F9F7F2] text-xs px-4 py-2 flex items-center gap-2 animate-fade-in shadow-md font-mono border border-white/10">
          <span className="material-symbols-outlined text-[16px] text-[#52B788]">check_circle</span>
          <span>{attachAlert}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
        {/* Left Column: Recent Alerts & Conversations List (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4 h-full overflow-hidden">
          {/* Recent Alerts Bento Card */}
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 shadow-xs p-4 flex flex-col shrink-0">
            <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-[#1A1A1A]/10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5 font-mono">
                <span className="material-symbols-outlined text-[#1A1A1A] text-[16px]">
                  notifications_active
                </span>
                <span>System Alerts</span>
              </h3>
              {alerts.length > 0 && (
                <button
                  id="btn-clear-alerts"
                  onClick={onClearAlerts}
                  className="text-[10px] text-[#9E472A] hover:underline font-bold uppercase tracking-wider cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="space-y-1.5 overflow-y-auto max-h-[130px] pr-1">
              {alerts.length === 0 ? (
                <p className="text-xs text-[#777] italic py-2">No pending notifications</p>
              ) : (
                alerts.slice(0, 3).map((alt) => (
                  <div
                    key={alt.id}
                    className="flex items-start gap-2.5 p-2 hover:bg-[#F5F2EB] transition-colors cursor-pointer group border border-transparent hover:border-[#1A1A1A]/10"
                  >
                    <div
                      className={`w-6 h-6 ${alt.iconBg} flex items-center justify-center shrink-0 mt-0.5 border border-[#1A1A1A]/10`}
                    >
                      <span className={`material-symbols-outlined ${alt.iconColor} text-[14px]`}>
                        {alt.icon}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-serif italic text-[#1A1A1A] leading-tight truncate">
                        {alt.title}
                      </p>
                      <p className="text-[11px] text-[#555] leading-tight truncate font-light">
                        {alt.subtitle}
                      </p>
                      <span className="text-[9px] font-mono text-[#888] mt-0.5 block">
                        {alt.time}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Conversations List Bento Card */}
          <div className="bg-[#FFFFFF] border border-[#1A1A1A]/10 shadow-xs flex flex-col flex-1 overflow-hidden min-h-[300px]">
            <div className="p-3.5 border-b border-[#1A1A1A]/10 flex items-center justify-between shrink-0 bg-[#FFFFFF]">
              <h3 className="font-serif italic text-base text-[#1A1A1A]">Direct Dispatches</h3>
              <span className="text-[10px] bg-[#F5F2EB] text-[#1A1A1A] px-2 py-0.5 border border-[#1A1A1A]/15 font-mono font-bold">
                {conversations.length} Active
              </span>
            </div>

            {/* Filter Search */}
            <div className="px-3 py-2 border-b border-[#1A1A1A]/10 shrink-0 bg-[#F5F2EB]">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 text-[15px]">
                  search
                </span>
                <input
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder="Filter conversations..."
                  className="w-full pl-8 pr-3 py-1.5 bg-[#FFFFFF] border border-[#1A1A1A]/15 text-xs text-[#1A1A1A] placeholder-[#888] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            {/* Chats Scroll List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#1A1A1A]/10">
              {filteredChats.map((chat) => {
                const isActive = activeConversation?.id === chat.id;

                return (
                  <div
                    key={chat.id}
                    id={`chat-item-${chat.id}`}
                    onClick={() => onSelectChat(chat.id)}
                    className={`px-3.5 py-3 cursor-pointer flex gap-3 items-center transition-all relative ${
                      isActive
                        ? 'border-l-3 border-[#1A1A1A] bg-[#F5F2EB]'
                        : 'border-l-3 border-transparent hover:bg-[#F9F7F2]'
                    }`}
                  >
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      {chat.partnerAvatar ? (
                        <img
                          src={chat.partnerAvatar}
                          alt={chat.partnerName}
                          className="w-9 h-9 object-cover border border-[#1A1A1A]/20"
                        />
                      ) : (
                        <div
                          className="w-9 h-9 flex items-center justify-center font-serif italic text-sm text-[#1A1A1A] border border-[#1A1A1A]/20"
                          style={{ backgroundColor: chat.avatarBgColor || '#EAE5D8' }}
                        >
                          {chat.avatarInitials || chat.partnerName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      {chat.online && (
                        <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#2D5A3B] border border-white" />
                      )}
                    </div>

                    {/* Chat summary snippet */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <p className={`text-xs ${isActive ? 'font-serif italic font-bold text-[#1A1A1A]' : 'font-medium text-[#1A1A1A]'}`}>
                          {chat.partnerName}
                        </p>
                        <span className="text-[10px] font-mono text-[#888]">
                          {chat.lastTime}
                        </span>
                      </div>
                      <p className="text-xs text-[#555] truncate font-light">
                        {chat.lastMessage}
                      </p>
                      {chat.issueCode && (
                        <span className="inline-block mt-1 px-1.5 py-0.2 text-[9px] font-mono font-bold bg-[#9E472A]/10 text-[#9E472A] border border-[#9E472A]/30">
                          {chat.issueCode}
                        </span>
                      )}
                    </div>

                    {/* Unread indicator */}
                    {chat.unreadCount > 0 && (
                      <span className="w-1.5 h-1.5 bg-[#1A1A1A] shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Active Chat Canvas (8 cols) */}
        <div className="lg:col-span-8 flex flex-col h-full bg-[#FFFFFF] border border-[#1A1A1A]/10 shadow-xs overflow-hidden">
          {/* Chat Pane Header */}
          <div className="p-3.5 sm:p-4 border-b border-[#1A1A1A]/10 flex items-center justify-between bg-[#FFFFFF] z-10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                {activeConversation.partnerAvatar ? (
                  <img
                    src={activeConversation.partnerAvatar}
                    alt={activeConversation.partnerName}
                    className="w-9 h-9 object-cover border border-[#1A1A1A]/20"
                  />
                ) : (
                  <div
                    className="w-9 h-9 flex items-center justify-center font-serif italic text-sm text-[#1A1A1A] border border-[#1A1A1A]/20"
                    style={{ backgroundColor: activeConversation.avatarBgColor || '#EAE5D8' }}
                  >
                    {activeConversation.avatarInitials || activeConversation.partnerName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                {activeConversation.online && (
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#2D5A3B] border border-white" />
                )}
              </div>
              <div>
                <h2 className="font-serif italic text-base sm:text-lg text-[#1A1A1A]">
                  {activeConversation.partnerName}
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-[#666] font-mono">
                  <span className="w-1.5 h-1.5 bg-[#2D5A3B]" />
                  <span>{activeConversation.partnerRole}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-job-details-chat"
                onClick={() => onOpenJobDetails(activeConversation.jobId || 'JOB-8942-XQ')}
                className="px-3 py-1.5 bg-[#F5F2EB] hover:bg-[#EAE5D8] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border border-[#1A1A1A]/15 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px] text-[#1A1A1A]">info</span>
                <span className="hidden sm:inline">Reference Dossier</span>
              </button>
            </div>
          </div>

          {/* Messages Feed Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F9F7F2] flex flex-col">
            {/* Date Divider */}
            <div className="flex justify-center my-1">
              <span className="px-3 py-0.5 bg-[#FFFFFF] border border-[#1A1A1A]/10 text-[#666] font-mono text-[9px] uppercase tracking-widest font-bold">
                Today's Transcript
              </span>
            </div>

            {activeConversation.messages.map((msg) => {
              const isMe = msg.sender === 'user';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[85%] ${isMe ? 'self-end' : 'self-start'}`}
                >
                  <div className="flex items-end gap-2">
                    {!isMe && (
                      <div className="w-6 h-6 bg-[#EAE5D8] overflow-hidden shrink-0 border border-[#1A1A1A]/20">
                        {activeConversation.partnerAvatar ? (
                          <img
                            src={activeConversation.partnerAvatar}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[9px] font-serif italic">
                            {activeConversation.partnerName[0]}
                          </div>
                        )}
                      </div>
                    )}

                    <div
                      className={`px-4 py-2.5 shadow-xs text-xs sm:text-sm leading-relaxed ${
                        isMe
                          ? 'bg-[#1A1A1A] text-[#F9F7F2] border border-[#1A1A1A]'
                          : 'bg-[#FFFFFF] text-[#1A1A1A] border border-[#1A1A1A]/15 font-light'
                      }`}
                    >
                      <p>{msg.text}</p>
                    </div>

                    {isMe && (
                      <img
                        src={PRO_PROFILE.avatar}
                        alt="Mahipal"
                        className="w-6 h-6 object-cover shrink-0 border border-[#1A1A1A]/20"
                      />
                    )}
                  </div>

                  {/* Optional Estimate Card inside message */}
                  {msg.estimateCard && (
                    <div className="mt-2 w-full sm:w-[320px] bg-[#FFFFFF] border border-[#1A1A1A]/20 p-3.5 shadow-xs">
                      <div className="flex justify-between items-center border-b border-[#1A1A1A]/10 pb-2 mb-2">
                        <span className="text-[9px] font-bold tracking-widest text-[#1A1A1A]/60 uppercase font-mono">
                          Official Scope & Quote
                        </span>
                        <span className="font-mono text-sm font-bold text-[#2D5A3B]">
                          ₹{msg.estimateCard.amount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#F5F2EB] text-[#1A1A1A] border border-[#1A1A1A]/15 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[16px]">build</span>
                        </div>
                        <div>
                          <p className="text-xs font-serif italic font-bold text-[#1A1A1A]">
                            {msg.estimateCard.title}
                          </p>
                          <p className="text-[10px] font-mono text-[#666]">
                            {msg.estimateCard.estTime}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={`flex items-center gap-1 text-[9px] font-mono text-[#888] mt-1 ${isMe ? 'pr-8' : 'pl-8'}`}>
                    <span>{msg.time}</span>
                    {isMe && (
                      <span className="material-symbols-outlined text-[13px] text-[#2D5A3B]">
                        done_all
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Estimate Builder Drawer if toggled */}
          {showEstimateBuilder && (
            <div className="p-3 bg-[#F5F2EB] border-t border-[#1A1A1A]/15 flex flex-col gap-2 animate-fade-in text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[10px] uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1 font-mono">
                  <span className="material-symbols-outlined text-[15px]">receipt_long</span>
                  <span>Attach Formal Estimate Card</span>
                </span>
                <button
                  onClick={() => setShowEstimateBuilder(false)}
                  className="text-[10px] uppercase font-bold text-[#888] hover:text-[#1A1A1A] cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="number"
                  placeholder="Amount (₹)"
                  value={estimateAmount}
                  onChange={(e) => setEstimateAmount(e.target.value)}
                  className="p-2 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-mono font-bold text-xs"
                />
                <input
                  type="text"
                  placeholder="Service description"
                  value={estimateTitle}
                  onChange={(e) => setEstimateTitle(e.target.value)}
                  className="p-2 border border-[#1A1A1A]/20 bg-[#FFFFFF] text-xs"
                />
                <input
                  type="text"
                  placeholder="Est. time (e.g. 2 hours)"
                  value={estimateTime}
                  onChange={(e) => setEstimateTime(e.target.value)}
                  className="p-2 border border-[#1A1A1A]/20 bg-[#FFFFFF] text-xs font-mono"
                />
              </div>
            </div>
          )}

          {/* Input Footer Area */}
          <form onSubmit={handleSend} className="p-3.5 border-t border-[#1A1A1A]/10 bg-[#FFFFFF] shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAttachClick}
                aria-label="Attach receipt or photo"
                className="p-2 text-[#555] hover:text-[#1A1A1A] hover:bg-[#F5F2EB] transition-colors shrink-0 cursor-pointer"
                title="Attach Document / Photo"
              >
                <span className="material-symbols-outlined text-[18px]">attach_file</span>
              </button>

              <button
                type="button"
                onClick={() => setShowEstimateBuilder(!showEstimateBuilder)}
                aria-label="Create Estimate"
                className={`p-2 transition-colors shrink-0 text-xs flex items-center justify-center cursor-pointer ${
                  showEstimateBuilder
                    ? 'bg-[#1A1A1A] text-[#F9F7F2]'
                    : 'text-[#555] hover:text-[#1A1A1A] hover:bg-[#F5F2EB]'
                }`}
                title="Generate Estimate Card"
              >
                <span className="material-symbols-outlined text-[18px]">request_quote</span>
              </button>

              <input
                id="input-chat-message"
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Compose a message to client or supervisor..."
                className="flex-1 bg-[#F5F2EB] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] placeholder-[#888] focus:outline-none focus:border-[#1A1A1A]"
              />

              <button
                id="btn-send-message"
                type="submit"
                disabled={!inputText.trim() && !showEstimateBuilder}
                aria-label="Send message"
                className="px-3.5 py-2 bg-[#1A1A1A] text-[#F9F7F2] hover:bg-[#333] disabled:opacity-40 disabled:hover:bg-[#1A1A1A] transition-colors shrink-0 flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wider shadow-xs cursor-pointer"
              >
                <span>Dispatch</span>
                <span className="material-symbols-outlined text-[14px]">send</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
