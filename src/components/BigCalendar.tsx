"use client";
import { Calendar, momentLocalizer, View, Views } from "react-big-calendar";
import moment from "moment";
import { calendarEvents } from "@/lib/data";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useState } from "react";

const localizer = momentLocalizer(moment);

const BigCalendar = () => {
  const [view, setView] = useState<View>(Views.WORK_WEEK);

  const handleViewChange = (selectedView: View) => {
    setView(selectedView);
  };
  
  return (
    <Calendar
      localizer={localizer}
      events={calendarEvents}
      startAccessor="start"
      endAccessor="end"
      views={["work_week", "day"]}
      view={view}
      onView={handleViewChange}
      style={{ height: "98%" }}
      min={new Date(2025, 9, 1, 8, 0)} // 8:00 AM
      max={new Date(2025, 9, 1, 17, 0)} // 5:00 PM
      step={30} // 30-minute intervals
    />
  );
};
export default BigCalendar;
