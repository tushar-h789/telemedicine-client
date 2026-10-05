// import CalendarView from "./_components/calendarView";

import CalendarView from "./_components/calendarView";

export default function Calendar() {

  

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div className="p-6">
          <h2 className="dmSerif text-2xl font-normal leading-[36px] text-[#004D49]">
            Appointment Schedule
          </h2>
          <p className=" py-2inter text-sm font-normal leading-[22px] text-[#A4A4A4]">
            There is the latest update for the last 1 Month. Check now
          </p>
        </div>
      </div>

      <div></div>
      <div className="xl:p-6 lg:p-0 md:p-4"><CalendarView /></div>
    </div>
  );
}
