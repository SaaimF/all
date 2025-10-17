
import React from 'react'
import TermsText from './Components/TermsText';
import PolicyHeroSection from '@/components/common/PolicyHeroSection';

export const metadata = {
    title: "Terms and Conditions | Quantum Cubix Digital Agency",
    description: "Read the official Terms and Conditions for using Quantum Cubix services. This document outlines the legal agreement governing our client relationships."
};

const TermsAndConditions = () => {
    return (
        <div>
            <PolicyHeroSection
                title="Terms &"
                highlight1=" Conditions"
                backgroundGif={"/images/globe_anim.gif"}
                floatingImage={"/images/terms.png"}
                height={200}
                width={200}
                position='center'
            />

            <TermsText />
        </div>
    )
}

export default TermsAndConditions;