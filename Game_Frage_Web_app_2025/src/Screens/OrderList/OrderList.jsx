import React, { useState } from 'react'
import Container from '../../Components/Container'
import PurchaseTable from '../../Components/PurchaseTable'
import PageHeader from '../../Components/PageHeader'
import PaymentApproval from './Components/PaymentApproval'
import Disputed from './Components/Disputed'
import api from '../../api/AxiosInterceptor'
import ENDPOINTS from '../../Utils/Endpoints'

const OrderList = () => {
    const tabs = ["All", "Pending", "Disputed", "Completed", "Declined"];
    const [activeTab, setActiveTab] = useState("All");
    const [selectedModal, setSelectedModal] = useState(null);
    const [selectedDisputeId, setSelectedDisputeId] = useState(null);

    const [orderList, setOrderList] = useState([]);
    const [selectedId, setSelectedId] = useState()
    const getOrderListData = (async () => {
        try {
            const response = await api.get({ url: ENDPOINTS.GETORDERLISTS.GET });
            setOrderList(response)
        } catch (error) {
            console.log(error);

        }
    })

    useState(() => {
        getOrderListData()
    }, [])

    // console.log("selectedDisputeId", selectedDisputeId);



    return (
        <Container>
            <PageHeader pageName={'Orders List'} date tab={selectedModal === "Pending" ? false : true} tabcontent={tabs} setActiveTab={setActiveTab} activeTab={activeTab} />

            {
                selectedModal === "pending"  || selectedModal === "declined" ?
                    <PaymentApproval getOrderListData={getOrderListData} selectedId={selectedId} setSelectedModal={setSelectedModal} selectedDisputeId={selectedDisputeId} />
                    :
                    selectedModal === "dispute" ?
                        <Disputed setSelectedModal={setSelectedModal} selectedId={selectedId} selectedDisputeId={selectedDisputeId} />
                        :
                        <PurchaseTable orderList={orderList} activeTab={activeTab} setSelectedModal={setSelectedModal} setSelectedDisputeId={setSelectedDisputeId} setSelectedId={setSelectedId} />
            }

        </Container>
    )
}

export default OrderList