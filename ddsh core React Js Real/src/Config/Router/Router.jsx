import { createBrowserRouter } from "react-router-dom";
import Layout from "../../Layout";
import { lazy } from "react";
import ServiceDetailPage from "../../service-detail";
import Blogs from "../../Screens/Blogs";
import BlogDetailPage from "../../Screens/blogs-detail";
import NotFoundPage from "../../Screens/pageNotFound";
import TermsAndConditions from "../../Screens/TermsAndConditions";
import PrivacyPolicy from "../../Screens/PrivacyPolicy";

const Home = lazy(() => import("../../Screens/Home/Index"));
const Services = lazy(() => import("../../Screens/Services"));
const Work = lazy(() => import("../../Screens/Works"));
const About = lazy(() => import("../../Screens/About"));
const ContactUs = lazy(() => import("../../Screens/ContactUs"));
const Careers = lazy(() => import("../../Screens/Careers"));


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/service-detail/:slug",
        element: <ServiceDetailPage />,
      },
      {
        path: "/work",
        element: <Work />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/careers",
        element: <Careers />,
      },
      {
        path: "/blogs",
        element: <Blogs />,
      },
      {
        path: "/blogs-detail/:slug",
        element: <BlogDetailPage />,
      },
      {
        path: "/terms-and-conditions",
        element: <TermsAndConditions />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },

    ],
  },

  { path: "*", element: <NotFoundPage /> },
]);
