import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface EventDate {
  date: string; // Format: YYYY-MM-DD
  title: string;
  type: "physical" | "digital" | "podcast";
}

interface EventCalendarProps {
  events: EventDate[];
  onDateClick?: (date: string) => void;
}

export function EventCalendar({ events, onDateClick }: EventCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const hasEvent = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    const dateStr = `${year}-${month}-${dayStr}`;
    
    return events.some((event) => event.date === dateStr);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString("tr-TR", { month: "long" });
  const year = currentDate.getFullYear();

  const days = [];
  // Empty cells for days before the first day of month
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square"></div>);
  }
  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const hasEventOnDay = hasEvent(day);
    days.push(
      <button
        key={day}
        onClick={() => {
          if (hasEventOnDay && onDateClick) {
            const year = currentDate.getFullYear();
            const month = String(currentDate.getMonth() + 1).padStart(2, "0");
            const dayStr = String(day).padStart(2, "0");
            onDateClick(`${year}-${month}-${dayStr}`);
          }
        }}
        className={`aspect-square rounded-lg flex items-center justify-center text-sm relative transition ${
          hasEventOnDay
            ? "bg-[#4e134c] text-white hover:bg-[#e6a7e4] hover:text-[#4e134c] cursor-pointer"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        {day}
        {hasEventOnDay && (
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full"></div>
        )}
      </button>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigateMonth("prev")}
          className="p-1 hover:bg-gray-100 rounded transition"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="text-center">
          <div className="font-semibold text-gray-900 capitalize">{monthName}</div>
          <div className="text-xs text-gray-500">{year}</div>
        </div>
        <button
          onClick={() => navigateMonth("next")}
          className="p-1 hover:bg-gray-100 rounded transition"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"].map((day) => (
          <div key={day} className="text-xs text-gray-500 text-center font-medium">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">{days}</div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span>Etkinlik Günü</span>
        </div>
      </div>
    </div>
  );
}
