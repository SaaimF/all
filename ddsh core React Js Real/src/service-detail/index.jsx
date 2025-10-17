import React, { Suspense } from "react";
import ServiceDetailInner from "./ServiceDetailInner";

const ServiceDetailPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ServiceDetailInner />
    </Suspense>
  );
};

export default ServiceDetailPage;
