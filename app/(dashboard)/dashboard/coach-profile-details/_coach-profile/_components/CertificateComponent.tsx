"use client";
import React, { useState } from "react";
import { Trash2, Upload } from "lucide-react";


const CertificateComponent = ({ isCoach }) => {
  // const handleCertificateSave = (e: React.FormEvent<HTMLFormElement>) => {};

  const [selectedCertificates, setSelectedCertificates] = useState<number[]>(
    []
  );

  const initialFormState = {
    certificates: [] as File[],
  };
  const [formData, setFormData] = useState(initialFormState);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [removeActive, setRemoveActive] = useState(false);
  // const [confirmRemove, setConfirmRemove] = useState(false);

  const handleRemoveButtonClick = () => {
    if (removeActive && selectedCertificates.length > 0) {
      // Remove selected
      setFormData((prev) => ({
        ...prev,
        certificates: prev.certificates.filter(
          (_, i) => !selectedCertificates.includes(i)
        ),
      }));
      setSelectedCertificates([]);
      setRemoveActive(false);
      setPreviewIndex(null);
      // setConfirmRemove(false);
    } else {
      // Toggle remove mode
      setRemoveActive((prev) => !prev);
      setSelectedCertificates([]); // Reset previous selection
    }
  };

  // const removeButtonHandle = () => {
  //   setConfirmRemove(true);
  // };

  const handleImage = (index: number) => {
    if (removeActive) {
      setSelectedCertificates((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    } else {
      setPreviewIndex(index);
    }
  };

  console.log(selectedCertificates);

  return (
    <div className="border border-[#DCE4E8] rounded-[12px] xl:p-6 md:p-4 p-2">
      <div className="flex justify-between items-center">
        <h2 className="lg:text-2xl md:text-xl text-lg dmSerif leading-[150%] text-[#004D49] mb-4">
          Certifications
        </h2>
        <div className="flex xl:flex-row flex-col gap-2">
          {isCoach && (
            <form
              className={`${
                selectedCertificates.length > 0 ? "hidden" : "block"
              }`}
            >
              <label className="flex flex-col px-3 py-[9px] items-center justify-center border-2 border-dashed border-[#E9E9EA] rounded-[8px] bg-[#E6EDED] cursor-pointer hover:border-[#004D49] transition-colors">
                <span className="flex gap-2 items-center text-[#4A4C56] lg:text-base text-sm  font-medium leading-[130%]">
                  <Upload size={16} /> Add Certificates
                </span>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    if (e.target.files) {
                      setFormData((prev) => ({
                        ...prev,
                        certificates: [
                          ...prev.certificates,
                          ...Array.from(e.target.files),
                        ],
                      }));
                    }
                  }}
                  className="hidden"
                />
              </label>
            </form>
          )}

          {isCoach && (
            <div className="flex gap-2">
              {selectedCertificates.length > 0 && (
                <button
                  onClick={() => {
                    setRemoveActive(false);
                    setSelectedCertificates([]);
                  }}
                  className={` border border-[#DCE4E8] w-full xl:w-auto rounded-md xl:px-4 px-2 xl:py-2 py-1 
    flex items-center gap-2 transition-all duration-300 cursor-pointer hover:bg-[#004D49] hover:text-white hover:border-transparent
    
  `}
                >
                  Cancel Remove
                </button>
              )}

              <div>
                <button
                  onClick={handleRemoveButtonClick}
                  className={` border w-full xl:w-auto rounded-md xl:px-4 px-2 xl:py-2 py-1 
    flex items-center gap-2 transition-all duration-300 cursor-pointer
    ${
      removeActive
        ? "bg-[#EB3D4D] text-white"
        : "hover:bg-[#EB3D4D] hover:text-white"
    }
  `}
                >
                  <Trash2 className="md:w-4 md:h-4 w-3 h-3" />
                  <span className="lg:text-base text-sm ">
                    {selectedCertificates.length > 0
                      ? "Confirm Remove"
                      : "Remove Certificate"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="md:space-y-4 mt-4 md:mt-0 mb-4 overflow-y-auto max-h-[150px]">
        {formData.certificates.length > 0 && (
          <div className="mt-4">
            <p
              className={`mb-2  font-medium ${
                removeActive ? "text-base text-red-400" : "text-sm"
              }`}
            >
              {removeActive ? "Select To Remove" : "Preview:"}{" "}
            </p>
            <div className="flex gap-4 flex-wrap">
              {formData.certificates.map((file, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(file)}
                  alt={`Certificate ${index + 1}`}
                  className={`h-25 object-cover rounded-md cursor-pointer transition duration-200 hover:opacity-80  ${
                    selectedCertificates.includes(index)
                      ? "border-red-500 border-2"
                      : "border-transparent"
                  }`}
                  onClick={() => handleImage(index)}
                />
              ))}
            </div>
          </div>
        )}
        {previewIndex !== null && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center select-none"
            onDoubleClick={(e) => e.preventDefault()}
          >
            <img
              src={URL.createObjectURL(formData.certificates[previewIndex])}
              alt={`Preview ${previewIndex + 1}`}
              className="xl:w-[60vw] md:w-[80vw] w-[95vw] h-[80vh] rounded shadow-lg"
            />

            {/* Close button */}
            <button
              onClick={() => setPreviewIndex(null)}
              className="absolute top-4 right-4 text-white text-5xl cursor-pointer font-bold hover:text-red-400"
            >
              &times;
            </button>

            {/* Prev button */}
            {previewIndex > 0 && (
              <button
                onClick={() =>
                  setPreviewIndex((prev) => (prev !== null ? prev - 1 : null))
                }
                className="absolute xl:left-[16%] lg:left-[5%] md:left-[3%] left-[1%] text-white hover:text-yellow-400 text-5xl cursor-pointer  font-bold bg-black/50 px-4 py-2 rounded hover:bg-black/70"
              >
                ‹
              </button>
            )}

            {/* Next button */}
            {previewIndex < formData.certificates.length - 1 && (
              <button
                onClick={() =>
                  setPreviewIndex((prev) => (prev !== null ? prev + 1 : null))
                }
                className="absolute xl:right-[16%] lg:right-[5%] md:right-[3%] right-[1%] text-white hover:text-yellow-400 text-5xl cursor-pointer bg-black/50  hover:bg-black/70 font-bold  px-4 py-2 rounded "
              >
                ›
              </button>
            )}
          </div>
        )}
      </div>

      {/* <button
        onClick={() => setShowAllCertifications(!showAllCertifications)}
        className={`border border-[#DCE4E8] rounded-md px-6 py-2 text-center ${
          certiFicateData.length > 2 ? "block" : "hidden"
        }`}
      >
        {showAllCertifications ? "See Less" : "See All"}
      </button> */}
    </div>
  );
};

export default CertificateComponent;
