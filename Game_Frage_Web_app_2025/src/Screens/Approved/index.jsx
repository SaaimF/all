import React from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import KycApprovedTable from './components/KycApprovedTable'

const ApprovedKyc = () => {
    return (
        <Container>
            <PageHeader pageName={`KYC Approved `} />
            <KycApprovedTable/>
        </Container>
    )
}

export default ApprovedKyc