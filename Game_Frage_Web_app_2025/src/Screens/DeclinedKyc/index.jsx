import React from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import KycDeclinedTable from './components/KycDeclinedTable'

const DeclinedKyc = () => {
    return (
        <Container>
            <PageHeader pageName={`KYC Declined `} />
            <KycDeclinedTable />
        </Container>
    )
}

export default DeclinedKyc