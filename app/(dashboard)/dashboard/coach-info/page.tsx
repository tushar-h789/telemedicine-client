"use client";

import { EllipsisVertical } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";

export default function CoachInfo() {
  const [coachesData, setCoachesData] = useState([]);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dropdownRef = useRef(null);
  const editModalRef = useRef(null);
  const deleteModalRef = useRef(null);

  useEffect(() => {
    const fetchCoaches = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/v1/coachesinfo"
        );
        const data = await response.json();
        console.log("data", data.coaches);

        setCoachesData(data.coaches);
      } catch (error) {
        console.error("Error fetching coaches:", error);
      }
    };
    fetchCoaches();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close dropdown if clicked outside
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }

      // Close edit modal if clicked outside
      if (
        editModalRef.current &&
        !editModalRef.current.contains(event.target)
      ) {
        setEditModalOpen(false);
      }

      // Close delete modal if clicked outside
      if (
        deleteModalRef.current &&
        !deleteModalRef.current.contains(event.target)
      ) {
        setIsModalOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleEdit = (coach) => {
    setActiveDropdown(null);
    setSelectedCoach(coach);
    setEditModalOpen(true);
  };

  const handleInputChange = (e) => {
    setSelectedCoach({ ...selectedCoach, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();

      // Add all coach data to formData
      Object.keys(selectedCoach).forEach((key) => {
        if (key === "image") {
          // Skip if image is a URL string
          if (selectedCoach[key] instanceof File) {
            formData.append("image", selectedCoach[key]);
          }
        } else {
          formData.append(key, selectedCoach[key]);
        }
      });

      const response = await fetch(
        `http://localhost:8000/api/v1/coachesinfo/${selectedCoach._id}`,
        {
          method: "PUT",
          body: formData, // Send as FormData instead of JSON
        }
      );

      if (response.ok) {
        // Refresh the coaches data after successful update
        const updatedResponse = await fetch(
          "http://localhost:8000/api/v1/coachesinfo"
        );
        const updatedData = await updatedResponse.json();
        setCoachesData(updatedData.coaches);
        setEditModalOpen(false);
      } else {
        console.error("Failed to update coach");
      }
    } catch (error) {
      console.error("Error updating coach:", error);
    }
  };

  const handleDelete = async (coachId) => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/v1/coachesinfo/${coachId}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        setCoachesData((prevCoaches) =>
          prevCoaches.filter((coach) => coach._id !== coachId)
        );
      } else {
        console.error("Failed to delete coach");
      }
    } catch (error) {
      console.error("Error deleting coach:", error);
    }
  };

  // Update handleInputChange for file input
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedCoach({ ...selectedCoach, image: file });
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Coach Information</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-6 py-3 text-left text-sm font-semibold">No.</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Image
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Age</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Education
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Experience
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Languages
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Location
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Certificates
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                More
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {coachesData.length > 0 ? (
              coachesData.map((coach, index) => (
                <tr key={coach._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{index + 1}</td>
                  <td className="px-6 py-4 text-sm">
                    {coach.image ? (
                      <Image
                        src={`http://localhost:8000${coach.image}`}
                        width={100}
                        height={100}
                        alt={`Coach ${index + 1}`}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500">No IMG</span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">{coach.age}</td>
                  <td className="px-6 py-4 text-sm">{coach.education}</td>
                  <td className="px-6 py-4 text-sm">{coach.experience}</td>
                  <td className="px-6 py-4 text-sm">
                    {Array.isArray(coach.language)
                      ? coach.language
                          .map((lang) => lang.replace(/["\[\]]/g, ""))
                          .join(", ")
                      : coach.language.replace(/["\[\]]/g, "")}
                  </td>

                  <td className="px-6 py-4 text-sm">{coach.location}</td>
                  <td className="px-6 py-4 text-sm">
                    {Array.isArray(coach.certification)
                      ? coach.certification
                          .map((certificate) =>
                            certificate.replace(/["\[\]]/g, "")
                          )
                          .join(", ")
                      : coach.certification.replace(/["\[\]]/g, "")}
                  </td>
                  <td className="px-6 py-4 text-sm relative dropdown-container">
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === coach._id ? null : coach._id
                        )
                      }
                      className="hover:bg-gray-100 p-1 rounded-full"
                    >
                      <EllipsisVertical className="w-5 h-5 cursor-pointer" />
                    </button>

                    {activeDropdown === coach._id && (
                      <div
                        ref={dropdownRef}
                        className="absolute right-14 top-5 mt-2 w-48 rounded-md shadow-lg bg-white border border-gray-200 z-10"
                      >
                        <div className="py-1">
                          <button
                            onClick={() => handleEdit(coach)}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              setIsModalOpen(true);
                              setSelectedCoach(coach);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer"
                          >
                            Delete
                          </button>
                          {isModalOpen && (
                            <div
                              className="fixed inset-0 flex items-center justify-center bg-black/30 bg-opacity-50"
                              onClick={(e) => {
                                if (e.target === e.currentTarget) {
                                  setIsModalOpen(false);
                                }
                              }}
                            >
                              <div
                                ref={deleteModalRef}
                                className="bg-white p-6 rounded-lg shadow-lg w-[500px]"
                              >
                                <h2 className="text-2xl font-semibold mb-4">
                                  Delete Coach
                                </h2>
                                <p className="mb-4">
                                  Are you sure you want to delete this coach?
                                </p>
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => handleDelete(coach._id)}
                                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-300 cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                  <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors duration-300 cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-sm text-center">
                  No coach data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editModalOpen && selectedCoach && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/30 bg-opacity-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setEditModalOpen(false);
            }
          }}
        >
          <div
            ref={editModalRef}
            className="bg-white p-6 rounded-lg shadow-lg w-96"
          >
            <h2 className="text-2xl font-semibold mb-4">Edit Coach</h2>

            <label className="block text-sm font-medium">Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full p-2 border rounded mb-3"
            />
            {selectedCoach.image && !(selectedCoach.image instanceof File) && (
              <Image
                src={`http://localhost:8000${selectedCoach.image}`}
                width={100}
                height={100}
                alt="Preview"
                className="w-20 h-20 rounded-full object-cover mb-3"
              />
            )}

            <label className="block text-sm font-medium">Age</label>
            <input
              type="text"
              name="age"
              value={selectedCoach.age}
              onChange={handleInputChange}
              className="w-full p-2 border rounded mb-3"
            />

            <label className="block text-sm font-medium">Education</label>
            <input
              type="text"
              name="education"
              value={selectedCoach.education}
              onChange={handleInputChange}
              className="w-full p-2 border rounded mb-3"
            />

            <label className="block text-sm font-medium">Experience</label>
            <input
              type="text"
              name="experience"
              value={selectedCoach.experience}
              onChange={handleInputChange}
              className="w-full p-2 border rounded mb-3"
            />

            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={() => setEditModalOpen(false)}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
