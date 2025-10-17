import React from "react";
import { useParams, useSearchParams } from "react-router-dom";
import ServiceDetail from "./ServiceDetail";
import { servicesData } from "../Utils/DummyData";

const ServiceDetailInner = () => {
    const params = useParams();
    const slug = params?.slug;


    const service = servicesData.find((s) => s.slug === slug);

    if (!service) return <div>Service not found</div>;

    return <ServiceDetail service={service} />;
};

export default ServiceDetailInner;
