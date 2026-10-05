const timeModifier = (time: string) => {
  const [hours, minutes] = time?.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes);

  // Format using en-US locale for AM/PM
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default timeModifier;