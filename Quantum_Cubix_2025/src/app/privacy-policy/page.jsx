import React from 'react'
import TermsText from '../terms-and-conditions/Components/TermsText'
import PolicyHeroSection from '@/components/common/PolicyHeroSection'
import PrivacyText from "@/app/privacy-policy/PrivacyText";

export const metadata = {
    title: "Privacy Policy | Quantum Cubix",
    description: "This Privacy Policy explains how Quantum Cubix collects, uses, and protects your personal information. Your data security is our top priority."
};
const PrivacyPolicy = () => {
    return (
        <div>
            <PolicyHeroSection
                title="Privacy"
                highlight1=" Policy"
                backgroundGif={"/images/globe_anim.png"}
                floatingImage={"/images/terms.png"}
                height={200}
                width={200}
            />

            <PrivacyText/>
        </div>
    )
}

export default PrivacyPolicy