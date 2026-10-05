import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const renderPageNumbers = () => {
    const pages = [];

    if (totalPages <= 3) {
      // If 3 or fewer pages, show all
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <button
            key={i}
            onClick={() => onPageChange(i)}
            className={`w-8 h-8 rounded-[8px] ${
              currentPage === i
                ? 'bg-[#D1DFDE] text-[#004D49]'
                : 'border border-[#C9C9C9] text-[#C9C9C9] hover:bg-gray-100'
            }`}
          >
            {i}
          </button>
        );
      }
      return pages;
    }

    // Always show first two pages
    for (let i = 1; i <= 2; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => onPageChange(i)}
          className={`w-8 h-8 rounded-[8px] ${
            currentPage === i
              ? 'bg-[#D1DFDE] text-[#004D49]'
              : 'border border-[#C9C9C9] text-[#C9C9C9] hover:bg-gray-100'
          }`}
        >
          {i}
        </button>
      );
    }

    // If current page is greater than 2 and not the last page
    if (currentPage > 2 && currentPage < totalPages) {
      if (currentPage > 3) {
        pages.push(
          <span key="ellipsis1" className="w-8 h-8 flex items-center justify-center">
            ...
          </span>
        );
      }
      
      pages.push(
        <button
          key={currentPage}
          onClick={() => onPageChange(currentPage)}
          className="w-8 h-8 rounded-[8px] bg-[#D1DFDE] text-[#004D49]"
        >
          {currentPage}
        </button>
      );
    }

    // Add ellipsis before last page if needed
    if (currentPage < totalPages - 1) {
      pages.push(
        <span key="ellipsis2" className="w-8 h-8 flex items-center justify-center">
          ...
        </span>
      );
    }

    // Always show last page
    pages.push(
      <button
        key={totalPages}
        onClick={() => onPageChange(totalPages)}
        className={`w-8 h-8 rounded-[8px] ${
          currentPage === totalPages
            ? 'bg-[#D1DFDE] text-[#004D49]'
            : 'border border-[#C9C9C9] text-[#C9C9C9] hover:bg-gray-100'
        }`}
      >
        {totalPages}
      </button>
    );

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="border w-8 h-8 flex items-center justify-center rounded-[8px] border-[#C9C9C9] disabled:opacity-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="14" viewBox="0 0 8 14" fill="none">
          <path d="M6.99995 0.999878C6.99995 0.999878 1.00001 5.41881 1 6.99993C0.999987 8.58104 7 12.9999 7 12.9999" stroke="#C9C9C9" />
        </svg>
      </button>

      {renderPageNumbers()}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="border w-8 h-8 flex items-center justify-center rounded-[8px] border-[#C9C9C9] disabled:opacity-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="14" viewBox="0 0 8 14" fill="none">
          <path d="M1.00005 1C1.00005 1 6.99999 5.41893 7 7.00005C7.00001 8.58116 1 13 1 13" stroke="#C9C9C9" />
        </svg>
      </button>
    </div>
  );
};

export default Pagination; 