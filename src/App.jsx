import React from 'react'
import Section1 from './components/Section-1/Section1'
import Section2 from './components/Section-2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1661955657913-510565d33ba2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29ya2luZyUyMHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900',
      intro: '',
      tag: 'Professional',
    },
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900',
      intro: '',
      tag: 'Satisfied',
    },
     {
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900',
      intro: '',
      tag: 'Underserved',
    },
     {
      img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900',
      intro: '',
      tag: 'Underprivileged',
    },
  ]
  return (
    <div className=''>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
