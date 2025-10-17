import React from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import SallerTable from '../../Components/SallerTable'

const Buyers = () => {
    return (
        <Container>

            <PageHeader date />
            <SallerTable activeTab={`All`} tableName="Recent Buyers" userInfoTitle={"Buyer Information"} params={'buyer'} />
        </Container>
    )
}

export default Buyers