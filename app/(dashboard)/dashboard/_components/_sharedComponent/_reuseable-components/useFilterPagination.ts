import { useEffect, useMemo, useRef, useState } from "react";

export const useFilterPagination = <T>(
  dataList: T[],
  types: string[],
  categoryKey: keyof T, // the key to check for category filtering
  itemsPerPage = 10
) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedType, setSelectedType] = useState(types[0]);
  const [showTypeFilter, setShowTypeFilter] = useState(false);

  const typeFilterRef = useRef<HTMLDivElement>(null);

const filteredData = useMemo(() => {
  if (selectedType === types[0]) return dataList;

  return dataList.filter((item) => {
    const category = item[categoryKey];

    // If it's a string, compare directly
    if (typeof category === "string") {
      return category.toLowerCase() === selectedType.toLowerCase();
    }

    // If it's an array, check if it includes the type
    if (Array.isArray(category)) {
      return category.some(
        (c) => c.toLowerCase() === selectedType.toLowerCase()
      );
    }

    // If it's neither, skip
    return false;
  });
}, [selectedType, dataList, types, categoryKey]);

  const totalPages = Math.ceil(filteredData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredData?.slice(startIndex, endIndex);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        typeFilterRef.current &&
        !typeFilterRef.current.contains(event.target as Node)
      ) {
        setShowTypeFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
    currentItems,
    currentPage,
    totalPages,
    setCurrentPage,
    selectedType,
    setSelectedType,
    showTypeFilter,
    setShowTypeFilter,
    typeFilterRef,
  };
};
