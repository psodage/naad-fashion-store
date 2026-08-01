"use client";

import { ANNOUNCEMENTS } from "@/lib/constants";

export function AnnouncementBar() {
  return (
    <div className="bg-[#050505] text-white text-xs py-2 relative overflow-hidden">
      {/* Desktop: show all announcements */}
      <div className="hidden md:flex items-center justify-center gap-8 px-4">
        {ANNOUNCEMENTS.map((item, i) => (
          <span key={i} className="flex items-center gap-1.5 whitespace-nowrap">
            <span>{item.icon}</span>
            <span className="text-white/90">{item.text}</span>
          </span>
        ))}
      </div>

      {/* Mobile: scrolling announcements */}
      <div className="md:hidden overflow-hidden">
        <div className="flex animate-[scroll_20s_linear_infinite] whitespace-nowrap">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-1.5 mx-6 whitespace-nowrap"
            >
              <span>{item.icon}</span>
              <span className="text-white/90">{item.text}</span>
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
