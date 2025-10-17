import React from "react";
import IntroBanner from "./Components/IntroBanner";
import OurProcess from "./Components/OurProcess";
import Services from "./Components/Services";
import WhyChoseUs from "./Components/WhyChoseUs";
import OurAwesomeWork from "./Components/OurAwesomeWork";
import CompletedWorks from "./Components/CompletedWorks";
import OurCompletedWork from "../../Components/CompletedWork/OurCompletedWork";
import Review from "../../Components/Review/Review";
import LatestBlogs from "./Components/LatestBlogs";
import OurBlogs from "../../Components/BlogCard/OurBlogs";
import GreatTogather from "./Components/GreatTogather";
import AboutVideo from "../About/Components/AboutVideo";

const Home = () => {
  return (
    <div>
      <IntroBanner />
      <OurProcess />
      <AboutVideo/>
      <Services />
      <WhyChoseUs />
      <OurAwesomeWork />
      <CompletedWorks />
      <div className="container mx-auto ">
        <OurCompletedWork />
      </div>
      <Review />
      <div className="container mx-auto ">
        <LatestBlogs />
        <OurBlogs />
      </div>
      {/* <OurTeam /> */}
      <GreatTogather />
    </div>
  );
};

export default Home;
