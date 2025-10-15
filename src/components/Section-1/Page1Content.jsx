import React from 'react'
import Page1Left from './Page1Left'
import Page1Right from './Page1Right'

const Page1Content = (props) => {
  return (
    <div className='h-[90vh] flex px-10 py-5 gap-5'>
      <Page1Left />
      <Page1Right users={props.users} />
    </div>
  )
}

export default Page1Content
