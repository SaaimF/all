import { over_technology } from '@/utils/dummyData'
import React from 'react'
import TechnologyTabs from './TechnologyTabs'

const OurTechnologies = () => {
    return (
        <section>


            <div className='container mx-auto md:p-6 p-4'>

                <div>

                    {/* Heading Section */}
                    <div className='space-y-4'>
                        <h5 className='sub-heading leading-relaxed font-monospace font-bold'>
                            Technologies we use
                        </h5>
                        <p className='md:w-[880px] heading3' >
                            Hire from our pool of 350+ specialized experts in web, mobile, and software engineering, specializing in the latest technologies and frameworks, ready to scale your development teams effortlessly.
                        </p>
                    </div>
                    {/* Heading Section */}
                    <div className='py-10'>
                        <TechnologyTabs />
                    </div>

                </div>




            </div>

        </section>
    )
}

export default OurTechnologies
