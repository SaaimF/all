import React from 'react'
import CareerHeader from './Components/CareerHeader'
import JobsCard from './Components/JobsCard'
import Review from '../../Components/Review/Review'

const Careers = () => {
    const [selectedTabs, setSelectedTabs] = React.useState(1);

    return (
        <div className='container mx-auto md:p-6 p-3'>
            <CareerHeader selectedTabs={selectedTabs} setSelectedTabs={setSelectedTabs} />
            <JobsCard selectedTabs={selectedTabs} />
            <Review />
        </div>
    )
}

export default Careers