"use client";

import React from "react";
import Link from "next/link";

const RefundText = () => {
    return (
        <div className="container mx-auto px-4 py-10 text-gray-800 space-y-4">
            <h1 className="text-3xl font-bold mb-6">Refund Policy</h1>

            <p className="mb-4 text-justify">
                QUANTUM CUBIX does not provide any Service without your prior approval,
                acknowledgement or acceptance to this Refund Policy (hereafter, the
                “Policy”) and the QUANTUM CUBIX Terms and Conditions (hereinafter, the
                “Terms”). You may access the Terms & Conditions <Link href={'/terms-and-conditions'} target={"_blank"}
                                                                      className="text-blue-600 underline"> here</Link>.
                By entering into an
                arrangement, contract or agreement with QUANTUM CUBIX for the provision of
                any Service, you give us your formal, exclusive and non-revocable
                acknowledgement, consent, approval and acceptance to all the terms and
                conditions outlined in the Terms and the Policy.
            </p>

            <p className="mb-4 text-justify">
                Capitalized terms used but not defined herein shall have the meanings
                assigned to them in the Terms. For the purpose of this Policy, “partial
                refund” means a <strong>50% refund</strong> of the amount received by QUANTUM CUBIX.
            </p>

            <p className="mb-4 text-justify">
                Due to the wide range of Services provided by QUANTUM CUBIX, it is not
                possible for us to provide a generic refund policy that is applicable to
                all kinds of Services. For this very reason, we have worked hard to
                provide this Service-specific Policy, in which our refund terms related to
                each Service are individually listed for your ease of reference.
            </p>

            <p className="mb-6 text-justify">
                At QUANTUM CUBIX, every project is extremely crucial to us and we strive to
                ensure that we handle each client with utmost care and professionalism. Our
                aim is to provide the best results as per the terms and conditions outlined
                in the Engagement Contract/Proposal. However, despite every measure, if you
                still remain unsatisfied with the end-results, you may opt for a refund,
                subject to the terms and conditions outlined herein.
            </p>

            <h2 className="text-2xl font-semibold mb-4">
                Content, Design, & Development Services
            </h2>
            <p className="mb-2 text-justify">
                Website Design & Development, eCommerce Solutions, Mobile Apps Design &
                Development, Logo Design & Branding, Web Copywriting, Landing Page Design,
                Flyer Design, Banner Design, Product Design, Product Descriptions, Website
                Content Writing, Blog Writing, Video Script:
            </p>
            <p className="mb-2 font-semibold text-justify">Full refund may be claimed within:</p>
            <ul className="list-disc pl-6 mb-4">
                <li>24 hours after you made the payment; or</li>
                <li>
                    48 hours from receiving your Brief Form/Questionnaire, duly filled in
                    by you or by QUANTUM CUBIX sales team, where a project manager has not
                    yet been assigned to your project.
                </li>
            </ul>

            <p className="mb-2 font-semibold text-justify">Partial refund may be claimed where:</p>
            <ul className="list-disc pl-6 mb-4">
                <li>
                    The first mock-up/delivery made failed to cover any guidelines mentioned
                    in your Brief Form/Questionnaire;
                </li>
                <li>
                    Your project manager goes unresponsive for 07 business days without
                    notifying or informing you; or
                </li>
                <li>
                    Order cancellation request is made within 24 hours from your order
                    being assigned to a project manager.
                </li>
            </ul>

            <p className="mb-2 font-semibold text-justify">No refund shall be provided in the event:</p>
            <ul className="list-disc pl-6 mb-6">
                <li>A partial payment was made;</li>
                <li>The primary design concept has been approved;</li>
                <li>You have demanded revisions;</li>
                <li>The cancellation has been made due to reasons unrelated to QUANTUM CUBIX;</li>
                <li>Company’s policies, or policy, have been violated;</li>
                <li>Other company or designer has been approached for the same project;</li>
                <li>The claim has crossed the given ‘request for refund’ time span;</li>
                <li>The business is closing or changing name or business;</li>
                <li>You fail to respond or reply to QUANTUM CUBIX for 07 business days;</li>
                <li>
                    You do not fill in and share the Brief Form/Questionnaire within 07
                    calendar days of making payment;
                </li>
                <li>
                    Reasons such as ‘change of mind’, ‘disagreement with partner’ or other
                    reasons that do not pertain to the service will not be subject to refund
                    under any circumstances;
                </li>
                <li>
                    Refund will only be applicable on a specific service, not the full
                    package;
                </li>
                <li>
                    Refunds will not be entertained once the client has approved the design
                    for development.
                </li>
            </ul>

            <p className="mb-6 font-semibold text-justify">
                Note: QUANTUM CUBIX holds all rights to reject any project or cancel the
                contract whenever it deems necessary. After the refund, you will not have
                any rights to use the delivered designs; they will be the sole property of
                QUANTUM CUBIX.
            </p>

            <h2 className="text-2xl font-semibold mb-4 text-justify">
                Marketing, Animations, & Other Services
            </h2>
            <p className="mb-4">
                Digital Marketing, SEO, Social Media Marketing (Organic/Paid), Email
                Marketing, PPC, Google/Bing Ads, Ad Design, YouTube Ads, SEO Writing,
                Article Writing, Illustrations, 2D/3D Animations, Video Editing, and more
                are not eligible for refund, in full or in part.
            </p>

            <h2 className="text-2xl font-semibold mb-4 ">
                General Terms and Conditions
            </h2>
            <ul className="list-disc pl-6 mb-6">
                <li>
                    No refund if required information is not provided within 07 calendar days
                    of payment.
                </li>
                <li>
                    No compensation for delay unless a signed penalty clause exists.
                </li>
                <li>
                    No refund for requests of changes, alterations, or termination.
                </li>
                <li>
                    No refund if unresponsive for 07 business days post-payment.
                </li>
                <li>
                    Refund for unutilized hourly services may be considered upon request.
                </li>
                <li>
                    Transaction charges will be deducted before refund issuance.
                </li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4">How to Apply For Refund</h2>
            <p className="mb-4 text-justify">
                If you are eligible for a refund and wish to cancel your order, you may
                send an email at:
                <a href="mailto:sales@quantumcubix.com" className="text-blue-600 underline">
                    sales@quantumcubix.com
                </a>
            </p>

            <h2 className="text-2xl font-semibold mb-4">Processing of Refunds</h2>
            <ul className="list-disc pl-6 mb-6">
                <li>
                    Partial Refunds will be processed and mailed within 30 to 45 business
                    days from the date of cancellation and will be brought about using either
                    through the merchant or through a cross-cheque.
                </li>
                <li>
                    Full Refunds will be processed and mailed within 45 to 60 business days
                    from the date of cancellation and will be brought about using either
                    through the merchant or through a cross-cheque.
                </li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4">Amendments</h2>
            <p className="mb-4 text-justify">
                QUANTUM CUBIX may, at any time, without notice to you and in its sole
                discretion, amend this Policy from time to time. You acknowledge that it is
                your responsibility to review this Policy periodically. Your continued use
                of QUANTUM CUBIX’ Website or Services after any such amendments shall be
                construed as your acknowledgement and acceptance thereof.
            </p>

            <h2 className="text-2xl font-semibold mb-4">Contact</h2>
            <p className="text-justify">
                If you have questions or suggestions about this Policy, please email us at:
                <a href="mailto:info@quantumcubix.com" className="text-blue-600 underline">
                    info@quantumcubix.com
                </a>
            </p></div>
    );
};

export default RefundText;
