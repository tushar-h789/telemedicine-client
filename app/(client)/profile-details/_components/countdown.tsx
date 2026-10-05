import React, { useEffect, useState } from "react";

const CountdownComponent = ({ endDate }) => {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    // Function to calculate time difference and update state
    const updateCountdown = () => {
      const nowDate = new Date(); // Current date/time
      const timeDifference = new Date(endDate).getTime() - nowDate.getTime();
      if (timeDifference <= 0) {
        // If the time is up, stop the countdown
        setIsExpired(true);
        clearInterval(interval);
        return;
      }

      // Calculate the remaining time
      setDays(Math.floor(timeDifference / (1000 * 60 * 60 * 24))); // Days remaining
      setHours(
        Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      ); // Hours remaining
      setMinutes(Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60))); // Minutes remaining
      setSeconds(Math.floor((timeDifference % (1000 * 60)) / 1000)); // Seconds remaining
    };

    // Set an interval to update the countdown every second (1000 milliseconds)
    const interval = setInterval(updateCountdown, 1000);

    updateCountdown();

    // Cleanup the interval on component unmount to prevent memory leaks
    return () => clearInterval(interval);
  }, [endDate]);


  return (
    <span
      className={`border px-2 py-1 rounded-md text-[#004d49] font-medium ${
        isExpired ? "bg-red-200 text-red-500" : "text-[#004D49]  bg-gray-200 text-sm"
      } border-white`}
    >
      {isExpired
        ? "Service Has Expired"
        : days <= 0
        ? // If today has arrived, show time countdown
          `SErvice Available: ${hours} hours ${minutes} minutes ${seconds} seconds`
        : // Else show days remaining
          `Service Available: ${days} days`}
    </span>
  );
};

export default CountdownComponent;
