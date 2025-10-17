import React, { useState } from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import ProductsCards from '../../Components/ProductsCards'
import ProductDetail from './Components/ProductDetail'
import { useLocation } from 'react-router-dom'
import api from '../../api/AxiosInterceptor'
import ENDPOINTS from '../../Utils/Endpoints'

const AllProducts = () => {
    const tabcontent = ["All", "Pending", "Rejected"];
    const [activeTab, setActiveTab] = useState("All");
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const type = queryParams.get("type");

    const [cardData, setCardData] = useState([])
    const getProductsData = (async () => {
        try {
            const response = await api.get({ url: ENDPOINTS.GETPRODUCTS.GET });
            setCardData(response?.posts)
        } catch (error) {
            console.log(error);

        }
    })

    useState(() => {
        getProductsData()
    }, [])





    const get_name = cardData.find((item) => item.title === type);


    return (
        <Container>
            <PageHeader pageName={'All Products'} tab setActiveTab={setActiveTab} activeTab={activeTab} tabcontent={tabcontent} />

            {
                get_name ? (

                    <ProductDetail getProductsData={getProductsData} cardData={cardData} />
                )
                    :
                    (

                        <ProductsCards activeTab={activeTab} cardData={cardData} />
                    )
            }
        </Container>
    )
}

export default AllProducts