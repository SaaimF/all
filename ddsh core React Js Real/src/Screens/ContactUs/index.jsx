import React from 'react'
import Container from '../../Components/Container'
import HereFromYou from './Components/HereFromYou'
import DotedMap from './Components/DotedMap'
import ReachUsForm from './Components/ReachUsForm'
import Review from '../../Components/Review/Review'

const ContactUs = () => {
  return (
    <div className='container mx-auto md:p-6 p-3'>
      <HereFromYou />
      <DotedMap />
      <ReachUsForm />
      {/* <Review /> */}
    </div>
  )
}

export default ContactUs