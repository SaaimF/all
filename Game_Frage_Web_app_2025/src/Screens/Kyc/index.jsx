import React from 'react'
import Container from '../../Components/Container'
import CustomerTable from '../../Components/CustomerTable'
import PageHeader from '../../Components/PageHeader'

const Kyc = () => {
    return (
        <Container>
            <PageHeader pageName={`KYC`} />
            <CustomerTable />
        </Container>
    )
}

export default Kyc