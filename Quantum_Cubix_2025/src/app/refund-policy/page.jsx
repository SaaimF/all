import React from 'react'
import PolicyHeroSection from '@/components/common/PolicyHeroSection'
import RefundText from "@/app/refund-policy/RefundText";

export const metadata = {
    title: "Refund Policy | Quantum Cubix",
    description: "Review the official Refund Policy for Quantum Cubix services. This document outlines the conditions and process for service cancellations and refunds."
};

const RefundPolicy = () => {
    
    return (
        <div>
            <PolicyHeroSection
                title="Refund"
                highlight1=" Policy"
                backgroundGif={"/images/globe_anim.png"}
                floatingImage={"/images/refund.png"}
                height={200}
                width={200}
            />

            <RefundText />
        </div>
    )
}

export default RefundPolicy