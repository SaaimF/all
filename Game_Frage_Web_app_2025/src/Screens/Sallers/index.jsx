import React from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import SallerTable from '../../Components/SallerTable'

const Sallers = () => {
    return (
        <Container>

            <PageHeader date />
            <SallerTable activeTab={`All`} tableName="Recent Sellers" userInfoTitle={"Seller Information"} params={'seller'} />
        </Container>
    )
}

export default Sallers