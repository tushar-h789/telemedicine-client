import React from "react";

interface TypeFilterDropdownProps {
  types: string[];
  selectedType: string;
  setSelectedType: (type: string) => void;
  showDropdown: boolean;
  setShowDropdown: (val: boolean) => void;
  dropdownRef: React.RefObject<HTMLDivElement>;
  isLoading?: boolean;
  header:string;
}

const TypeFilterDropdown: React.FC<TypeFilterDropdownProps> = ({
  types,
  selectedType,
  setSelectedType,
  showDropdown,
  setShowDropdown,
  dropdownRef,
  isLoading,
  header
}) => {
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-2xl dmSerif font-normal leading-[150%] text-[#004D49]">
        {header}
      </h2>

      {isLoading ? (
        <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
      ) : (
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center cursor-pointer inter font-normal text-[#19203166] text-sm gap-2 px-4 py-2 border border-[#19203166] rounded-md bg-[#F9FAFB] shadow-sm hover:bg-gray-100"
          >
            {selectedType}
          </button>
          {showDropdown && (
            <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-md shadow-lg z-10">
              {types.map((type, index) => (
                <button
                  key={`${type}-${index}`}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => {
                    setSelectedType(type);
                    setShowDropdown(false);
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TypeFilterDropdown;
