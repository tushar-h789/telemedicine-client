"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { logout } from "../../../../../src/redux/features/auth/authSlice"
import { useAppDispatch } from "../../../../../src/redux/hooks"
import authApi from "@/src/redux/features/auth/authApi";

interface UserProfileProps {
  onClose: () => void
}

export default function UserProfile({ onClose }: UserProfileProps) {
  const { data: user } = authApi.useMeQuery(null);
  const dispatch = useAppDispatch()
  const router = useRouter()

  const handleLogout = () => {
    dispatch(logout())
    router.push("/login")
  }

  if (!user) return null

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-[#004D49]">
        <h3 className="font-semibold text-white">Profile</h3>
        <button onClick={onClose} className="p-2 hover:bg-[#003d3a] rounded-lg text-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Profile Content */}
      <div className="flex-1 p-4 space-y-6 bg-[#f6f8f8]">
        {/* Avatar and Basic Info */}
        <div className="text-center">
          {user.data.avatar_url ? (
            <img
              src={user.data.avatar_url || "/placeholder.svg"}
              alt={user.data.name}
              className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
            />
          ) : (
            <div className="w-24 h-24 bg-[#004D49] rounded-full flex items-center justify-center text-white text-2xl font-semibold mx-auto mb-4">
              {user.data.name.charAt(0).toUpperCase()}
            </div>
          )}
          <h4 className="text-lg font-semibold text-gray-900">{user.data.name}</h4>
          <p className="text-sm text-gray-500 capitalize">{user.data.type}</p>
        </div>

        {/* User Details */}
        <div className="space-y-4">
          <div className="bg-white p-3 rounded-lg">
            <label className="text-sm font-medium text-[#004D49]">Email</label>
            <p className="text-gray-900">{user.data.email}</p>
          </div>

          {user.data.phone_number && (
            <div className="bg-white p-3 rounded-lg">
              <label className="text-sm font-medium text-[#004D49]">Phone</label>
              <p className="text-gray-900">{user.data.phone_number}</p>
            </div>
          )}

          {user.data.address && (
            <div className="bg-white p-3 rounded-lg">
              <label className="text-sm font-medium text-[#004D49]">Address</label>
              <p className="text-gray-900">{user.data.address}</p>
            </div>
          )}

          {user.data.city && user.data.country && (
            <div className="bg-white p-3 rounded-lg">
              <label className="text-sm font-medium text-[#004D49]">Location</label>
              <p className="text-gray-900">
                {user.data.city}, {user.data.country}
              </p>
            </div>
          )}

          {user.data.gender && (
            <div className="bg-white p-3 rounded-lg">
              <label className="text-sm font-medium text-[#004D49]">Gender</label>
              <p className="text-gray-900 capitalize">{user.data.gender}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full border-[#004D49] text-[#004D49] hover:bg-[#004D49] hover:text-white"
        >
          Logout
        </Button>
      </div>
    </div>
  )
}
