import React from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import AnalayticsCards from './Components/AnalayticsCards'
import SaleGraph from './Components/SaleGraph'
import BestSallers from './Components/BestSallers'
import PurchaseTable from '../../Components/PurchaseTable'

const DashBoard = () => {
    return (
        <Container>
            <PageHeader pageName={'Dashboard'} date />
            <AnalayticsCards />

            <div className="grid xl:grid-cols-[2fr_1fr] grid-cols-1 md:gap-6 w-full">
                {/* Left: Sale Graph */}
                <div className="">
                    <SaleGraph />
                </div>

                {/* Right: Best Sellers */}
                <div className="">
                    <BestSallers />
                </div>
            </div>

            {/* <Table data={orders} /> */}

            <div className='md:py-4 py-2'>
                <PurchaseTable activeTab={`All`} />
            </div>

        </Container>
    )
}

export default DashBoard