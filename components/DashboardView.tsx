"use client";

import { ArrowUp, ArrowDown, ChevronDown, Filter } from "lucide-react";

export default function DashboardView() {
  const stats = [
    { label: "Total Revenue", value: "$10,243.00", change: "+32.40%", isPositive: true, icon: "💵" },
    { label: "Total Dish Ordered", value: "23,456", change: "-12.40%", isPositive: false, icon: "🔖" },
    { label: "Total Customer", value: "1,234", change: "+2.40%", isPositive: true, icon: "👥" },
  ];

  const reports = [
    { name: "Eren Jaegar", menu: "Spicy seasoned seafood noodles", pay: "$125", status: "Completed" },
    { name: "Reiner Braunn", menu: "Salted Pasta with mushroom sauce", pay: "$145", status: "Preparing" },
    { name: "Levi Ackerman", menu: "Beef dumpling in hot and sour soup", pay: "$105", status: "Pending" },
    { name: "Historia Reiss", menu: "Hot spicy fried rice with omelet", pay: "$45", status: "Completed" },
  ];

  return (
    <div className="flex-1 flex h-full bg-[#1F1D2B] text-[#E0E6E9] overflow-hidden">
      
      {/* Left Columns layout area */}
      <div className="flex-1 p-6 flex flex-col gap-6 border-r border-[#393C49]/40 h-full overflow-y-auto scrollbar-none">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard</h1>
          <p className="text-xs text-[#ABBBC2] mt-1">Tuesday 2 Feb, 2021</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#1F1D2B] border border-[#393C49] rounded-xl p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-[#252836] rounded-lg text-sm">{stat.icon}</span>
                <span className={`text-xs font-bold flex items-center ${stat.isPositive ? "text-[#50D1AA]" : "text-[#FF7B89]"}`}>
                  {stat.change} {stat.isPositive ? <ArrowUp className="w-3 h-3 ml-0.5" /> : <ArrowDown className="w-3 h-3 ml-0.5" />}
                </span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-white mt-2">{stat.value}</h2>
              <p className="text-[11px] text-[#ABBBC2] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Order Report table container */}
        <div className="flex-1 flex flex-col min-h-0 bg-[#1F1D2B] border border-[#393C49] rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-white">Order Report</h2>
            <button className="border border-[#393C49] rounded-lg px-3 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-[#252836] text-white">
              <Filter className="w-3.5 h-3.5 text-[#ABBBC2]" /> Filter Order
            </button>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-none">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="text-[#ABBBC2] border-b border-[#393C49] text-[11px] font-bold">
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Menu</th>
                  <th className="pb-3">Total Payment</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#393C49]/30">
                {reports.map((row, index) => (
                  <tr key={index} className="text-[#E0E6E9] hover:bg-[#252836]/10">
                    <td className="py-3.5 font-medium">{row.name}</td>
                    <td className="py-3.5 text-[#ABBBC2] max-w-[180px] truncate pr-2">{row.menu}</td>
                    <td className="py-3.5 font-medium">{row.pay}</td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide inline-block text-center min-w-[75px]
                        ${row.status === "Completed" ? "bg-[#50D1AA]/10 text-[#50D1AA]" : 
                          row.status === "Preparing" ? "bg-[#9290FE]/10 text-[#9290FE]" : "bg-[#FFB574]/10 text-[#FFB574]"}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Column Layout Panel Component Container */}
      <div className="w-[372px] p-6 flex flex-col gap-6 h-full overflow-y-auto scrollbar-none shrink-0">
        <div className="bg-[#1F1D2B] border border-[#393C49] rounded-xl p-4 flex flex-col min-h-[310px]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-white">Most Ordered</h2>
            <button className="border border-[#393C49] rounded-lg px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-[#252836] text-white">
              Today <ChevronDown className="w-3.5 h-3.5 text-[#ABBBC2]" />
            </button>
          </div>

          <div className="flex flex-col gap-3.5 flex-1 overflow-y-auto scrollbar-none">
            {[
              { name: "Spicy seasoned seafood noodles", count: "200 dishes ordered", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=100" },
              { name: "Salted pasta with mushroom sauce", count: "120 dishes ordered", img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=100" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-3 items-center">
                <img src={item.img} alt="" className="w-10 h-10 rounded-full object-cover shadow-sm" />
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-xs font-bold text-white truncate">{item.name}</span>
                  <span className="text-[10px] text-[#ABBBC2] mt-0.5">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1F1D2B] border border-[#393C49] rounded-xl p-4 flex flex-col flex-1">
          <h2 className="text-sm font-bold text-white mb-4">Most Type of Order</h2>
          <div className="flex items-center gap-4 flex-1 justify-center">
            <div className="relative w-28 h-28 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#252836" strokeWidth="3.5" />
                <circle cx="18" cy="18" r="15" fill="none" stroke="#FF7B89" strokeWidth="3.5" strokeDasharray="65 100" />
              </svg>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2"><div className="w-2.5 h-2.5 rounded-full mt-1 bg-[#FF7B89]" /><div className="flex flex-col"><span className="text-xs font-bold text-white leading-none">Dine In</span><span className="text-[10px] text-[#ABBBC2] mt-0.5">200 users</span></div></div>
              <div className="flex items-start gap-2"><div className="w-2.5 h-2.5 rounded-full mt-1 bg-[#FFB574]" /><div className="flex flex-col"><span className="text-xs font-bold text-white leading-none">To Go</span><span className="text-[10px] text-[#ABBBC2] mt-0.5">122 users</span></div></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}