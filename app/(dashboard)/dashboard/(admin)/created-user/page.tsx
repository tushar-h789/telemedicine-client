"use client";

import { EllipsisVertical } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function CreatedUser() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  const [editingCell, setEditingCell] = useState<{
    index: number;
    field: "role" | "status" | null;
  }>({ index: -1, field: null });

  const roleOptions = ["user", "admin", "coach"];
  const statusOptions = ["active", "inactive", "pending"];

  const handleCellClick = (index: number, field: "role" | "status") => {
    setEditingCell((prev) => {
      if (prev.index === index && prev.field === field) {
        return { index: -1, field: null };
      }
      return { index, field };
    });
  };

  const handleOptionSelect = async (value: string) => {
    if (editingCell.index !== -1 && editingCell.field) {
      try {
        const updatedUsers = [...users];
        updatedUsers[editingCell.index][editingCell.field] = value;

        if (editingCell.field === "status") {
          console.log("Status changed:", {
            user: updatedUsers[editingCell.index].name,
            oldStatus: users[editingCell.index].status,
            newStatus: value,
          });

          // Add API call for status update
          await fetch(
            `http://localhost:8000/api/v1/users/updateuserstatus/${
              users[editingCell.index]._id
            }`,
            {
              method: "PATCH",
              body: JSON.stringify({ status: value }),
              headers: { "Content-Type": "application/json" },
            }
          );
        } else if (editingCell.field === "role") {
          console.log("Role changed:", {
            user: updatedUsers[editingCell.index].name,
            oldRole: users[editingCell.index].role,
            newRole: value,
          });
          await fetch(
            `http://localhost:8000/api/v1/users/updateuserrole/${
              users[editingCell.index]._id
            }`,
            {
              method: "PATCH",
              body: JSON.stringify({ role: value }),
              headers: { "Content-Type": "application/json" },
            }
          );
        }

        setUsers(updatedUsers);
      } catch (error) {
        console.error("Error updating user:", error);
      }
    }
    setEditingCell({ index: -1, field: null });
  };

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await fetch("http://localhost:8000/api/v1/users");
      const data = await response.json();
      console.log("data", data.users);
      setUsers(data.users);
    };
    fetchUsers();
  }, []);

  // Modify the click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!(event.target as Element).closest(".cell-dropdown")) {
        setEditingCell({ index: -1, field: null });
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Add new useEffect for handling action popup click outside
  useEffect(() => {
    function handleActionPopupClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (
        !target.closest(".ellipsis-icon") &&
        !target.closest(".action-popup")
      ) {
        setSelectedUser(null);
      }
    }

    document.addEventListener("mousedown", handleActionPopupClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleActionPopupClickOutside);
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/users/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (response.ok) {
        // Remove the deleted user from the users state
        setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
        setSelectedUser(null); // Close the action popup
      } else {
        console.error("Failed to delete user:", data);
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">Created User</h2>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">
                Full Name
              </th>
              <th scope="col" className="px-6 py-3">
                Phone
              </th>
              <th scope="col" className="px-6 py-3">
                Email
              </th>
              <th scope="col" className="px-6 py-3">
                User Role
              </th>
              <th scope="col" className="px-6 py-3">
                Status
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={index}
                className={`${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-gray-100`}
              >
                <td className="px-6 py-4">{user.name}</td>
                <td className="px-6 py-4">{user.phone}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td
                  className="px-6 py-4 relative cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCellClick(index, "role");
                  }}
                >
                  <div className="cell-dropdown">
                    <span
                      className={`${
                        user.role === "admin"
                          ? "text-green-500"
                          : user.role === "coach"
                          ? "text-blue-500"
                          : "text-red-500"
                      }`}
                    >
                      {user.role}
                    </span>
                    {editingCell.index === index &&
                      editingCell.field === "role" && (
                        <div className="absolute right-40 top-5 mt-1 w-32 bg-white border border-gray-100 rounded-md shadow-lg z-[999]">
                          {roleOptions.map((option) => (
                            <div
                              key={option}
                              className="px-4 py-2 hover:bg-gray-100 cursor-pointer capitalize"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOptionSelect(option);
                              }}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                      )}
                  </div>
                </td>
                <td
                  className="px-6 py-4 relative cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCellClick(index, "status");
                  }}
                >
                  <div className="cell-dropdown">
                    <span
                      className={`${
                        user.status === "active"
                          ? "text-green-500"
                          : user.status == "pending"
                          ? "text-yellow-500"
                          : "text-red-500"
                      }`}
                    >
                      {user.status}
                    </span>
                    {editingCell.index === index &&
                      editingCell.field === "status" && (
                        <div className="absolute right-32 top-5 mt-1 w-32 bg-white border border-gray-100 rounded-md shadow-lg z-[999]">
                          {statusOptions.map((option) => (
                            <div
                              key={option}
                              className="px-4 py-2 hover:bg-gray-100 cursor-pointer capitalize"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOptionSelect(option);
                              }}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                      )}
                  </div>
                </td>
                <td className="px-6 py-4 relative">
                  <EllipsisVertical
                    className="cursor-pointer ellipsis-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedUser(selectedUser === index ? null : index);
                    }}
                  />
                  {selectedUser === index && (
                    <div className="action-popup absolute right-[120px] top-5 mt-2 bg-white shadow-md rounded-md p-4 z-10 flex justify-center items-center gap-5">
                      <button className="block w-full text-left bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="block w-full text-left bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
