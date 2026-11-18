import { SidebarTrigger } from '@/components/ui/sidebar'
import { UserButton } from '@clerk/nextjs'
import React from 'react'

const AppHeader = () => {
  return (
    <div className='w-full p-4 border-b flex justify-between items-center'>
      <SidebarTrigger />
      <UserButton />
    </div>
  )
}

export default AppHeader
