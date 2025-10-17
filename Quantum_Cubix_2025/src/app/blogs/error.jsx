"use client";
import HeroSection from '@/components/common/HeroSection'
import Head from 'next/head';
import Link from 'next/link';
import React from 'react'

const Error = () => {
    return (
        <div>
            <Head>
                <meta property='og:title' content="404 - Blog Not Found | Quantum Cubix" key="title" />
                <meta property='og:description' content="Oops! The blog post you're looking for might have been removed, renamed, or never existed." key="description" />
            </Head>
            <HeroSection
                title="Insights That Inspire"
                highlight1="Growth"
                highlight2=""
                description="Stay ahead in the digital world with expert insights, trends, and strategies from Quantum Cubix. Our blog delivers valuable content on app development, tech innovation, design, and scalable digital solutions."
                // ctaText="GET STARTED"
                ctaLink="/contact"
                backgroundGif="/images/globe_anim.gif"
                floatingImageURL={"/images/blog-hero.png"}
                isBlack
                position="center"
            />

            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-4xl font-bold text-red-600">404 - Blog Not Found</h1>
                <p className="text-lg text-gray-600 mt-4 max-w-xl text-justify">
                    Oops! The blog post you're looking for might have been removed, renamed, or never existed.
                </p>
                <Link
                    href={"/"}
                    className="mt-6 inline-block bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-800 transition"
                >
                    Back to Home
                </Link>
            </div>

        </div>
    )
}

export default Error