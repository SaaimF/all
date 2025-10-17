import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import Footer from "@/components/Footer";
import "./globals.css";
import ClientWrapper from "@/components/ClientWrapper";

// Google Font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

// Local Fonts
const ttTunnels = localFont({
  variable: "--font-tunnels",
  display: "swap",
  src: [
    { path: "./fonts/TT-Tunnels-Trial-Regular.otf", weight: "400" },
    { path: "./fonts/TT-Tunnels-Trial-Light.otf", weight: "300" },
    { path: "./fonts/TT-Tunnels-Trial-Black.otf", weight: "900" },
    { path: "./fonts/TT-Tunnels-Trial-Bold.otf", weight: "700" },
    { path: "./fonts/TT-Tunnels-Trial-Thin.otf", weight: "100" },
  ],
});

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Quantum Cubix",
    url: "https://quantumcubix.com/",
    logo: "https://quantumcubix.com/wp-content/uploads/2023/11/quantum-logo.png",
    sameAs: [
      "https://www.facebook.com/QuantumCubixOfficial",
      "https://www.linkedin.com/company/quantumcubix",
      "https://www.instagram.com/quantumcubix",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-323-741-5991",
      contactType: "Customer Support",
      areaServed: "US",
      availableLanguage: ["English"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "4283 Express Lane, Suite PK3245",
      addressLocality: "Sarasota",
      addressRegion: "FL",
      postalCode: "34249",
      addressCountry: "US",
    },
  };

  return (
    <html lang="en" className={`${poppins.variable} ${ttTunnels.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Quantum Cubix</title>
        <meta
          name="google-site-verification"
          content="9UrUh8B2v9ugPvr0y255TRY7EyTv6e2TCySK9tH2G8U"
        />
        <meta
          name="description"
          content="We are a leading digital agency specializing in web & app development, digital marketing, and UI/UX design."
        />
        {/* ✅ JSON-LD stays in Server Component */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased !bg-white">
        {/* ✅ Analytics works fine in Server Layout */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7YZ8BXYKT4"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7YZ8BXYKT4');
          `}
        </Script>

        {/* ✅ Tawk.to Chat Widget */}
        <Script id="tawk-to" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/68c88c64cc211e19241b47a5/1j57m8qdg';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script>
        {/* tHIS IS fB PIXEL CODE START */}
        <script>
          {`!function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1405819144876692');
            fbq('track', 'PageView');
            `}
        </script>

        <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=1405819144876692&ev=PageView&noscript=1"
          alt=""
        />
        </noscript>
        {/* tHIS IS fB PIXEL CODE END */}

        

        <main>
          {/* ✅ All client-side animations/components go here */}
          <ClientWrapper>{children}</ClientWrapper>
          <Footer />
        </main>
      </body>
    </html>
  );
}
