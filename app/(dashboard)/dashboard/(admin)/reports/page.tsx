import React from 'react'
import CommonUserList from '../user-list/CommonUserList'

export default function AdminReportPage() {
  return (
    <CommonUserList report={true}></CommonUserList>
  )
}
