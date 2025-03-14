import React from 'react'
import Header from './_components/header'
import Footer from './_components/_footer/footer'
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  )
}
