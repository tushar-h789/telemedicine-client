  const dateModifier = (date: string) => {
   const formatedDate =  new Date(date?.split("T")[0]).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    return formatedDate;
  };

export default dateModifier;

