"use client";

import { useState } from "react";
import { Search, Send, Clock, CheckCheck } from "lucide-react";

export default function MessagesView() {
  const [threads] = useState([
    {
      id: "ch-1",
      customerName: "Eren Jaegar",
      avatarText: "EJ",
      lastMessage: "Is my spicy seafood noodle order currently on its way?",
      time: "14:32 PM",
      unread: true,
      messages: [
        { id: "m1", sender: "customer", text: "Hello, I placed an order around 10 minutes ago.", timestamp: "14:25 PM" },
        { id: "m3", sender: "customer", text: "Is my spicy seafood noodle order currently on its way?", timestamp: "14:32 PM" },
      ]
    }
  ]);

  return (
    <div className="flex-1 flex h-full bg-[#1F1D2B] text-[#E0E6E9] overflow-hidden">
      
      {/* Chat Thread Panel Sidebar area */}
      <div className="w-[332px] border-r border-[#393C49] flex flex-col h-full shrink-0 bg-[#1F1D2B]">
        <div className="p-6 flex flex-col gap-4 shrink-0">
          <h1 className="text-xl font-bold tracking-tight text-white">Customer Messages</h1>
          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#ABBBC2] absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search conversations..." className="w-full bg-[#252836] border border-[#393C49] rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder:text-[#ABBBC2] focus:outline-none" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-none px-4 pb-6 flex flex-col gap-2">
          {threads.map((thread) => (
            <button key={thread.id} className="w-full text-left p-4 rounded-xl flex gap-3 bg-[#252836] border border-[#393C49] relative">
              <div className="absolute left-0 top-4 bottom-4 w-1 bg-[#EA7C69] rounded-r-full" />
              <div className="w-10 h-10 rounded-full bg-[#393C49] flex items-center justify-center font-bold text-xs text-[#EA7C69] shrink-0">{thread.avatarText}</div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="flex justify-between items-baseline"><h3 className="text-xs font-bold text-white truncate">{thread.customerName}</h3><span className="text-[10px] text-[#ABBBC2]">{thread.time}</span></div>
                <p className="text-[11px] mt-1 truncate text-[#ABBBC2]">{thread.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Workspace Frame container panel streams */}
      <div className="flex-1 flex flex-col h-full bg-[#1F1D2B]">
        <div className="h-[88px] border-b border-[#393C49] px-6 flex items-center justify-between shrink-0 bg-[#1F1D2B]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#252836] border border-[#393C49] flex items-center justify-center font-bold text-xs text-[#EA7C69]">EJ</div>
            <div>
              <h2 className="text-sm font-bold text-white leading-none">Eren Jaegar</h2>
              <span className="text-[10px] text-[#EA7C69] inline-block mt-1 font-mono">Linked Order: #ORD-99210</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-none p-6 flex flex-col gap-4">
          {threads[0].messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col max-w-[70%] gap-1 ${msg.sender === "admin" ? "self-end items-end" : "self-start items-start"}`}>
              <div className={`px-4 py-3 rounded-2xl text-xs leading-relaxed ${msg.sender === "admin" ? "bg-[#EA7C69] text-white rounded-tr-none" : "bg-[#252836] border border-[#393C49] text-[#E0E6E9] rounded-tl-none"}`}>{msg.text}</div>
              <span className="text-[9px] text-[#ABBBC2] mt-0.5">{msg.timestamp}</span>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-[#393C49] bg-[#1F1D2B] flex items-center gap-3 shrink-0">
          <input type="text" placeholder="Reply..." className="flex-1 bg-[#252836] border border-[#393C49] rounded-xl py-3 px-4 text-xs text-white" />
          <button className="w-11 h-11 bg-[#EA7C69] text-white rounded-xl flex items-center justify-center"><Send className="w-4 h-4" /></button>
        </div>
      </div>

    </div>
  );
}