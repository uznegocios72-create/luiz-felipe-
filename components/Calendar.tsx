import React from 'react';

interface CalendarProps {
  completedTimestamps: number[];
}

const Calendar: React.FC<CalendarProps> = ({ completedTimestamps }) => {
  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();

  const completedDays = new Set(
    completedTimestamps.map(ts => new Date(ts).toDateString())
  );

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 for Sunday, 1 for Monday...

  const blanks = Array(firstDayOfMonth).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-text-primary">
          {today.toLocaleString('default', { month: 'long' })} {year}
        </h3>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {weekDays.map((day, index) => (
          <div key={index} className="font-semibold text-text-secondary">{day}</div>
        ))}
        {blanks.map((_, index) => <div key={`blank-${index}`}></div>)}
        {days.map(day => {
          const currentDate = new Date(year, month, day);
          const isCompleted = completedDays.has(currentDate.toDateString());
          const isToday = currentDate.toDateString() === today.toDateString();

          return (
            <div key={day} className={`w-8 h-8 flex items-center justify-center rounded-full mx-auto ${isToday ? 'border-2 border-brand-primary' : ''}`}>
              <span className={`w-full h-full flex items-center justify-center rounded-full ${isCompleted ? 'bg-brand-gradient text-white' : 'text-text-primary'}`}>
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;