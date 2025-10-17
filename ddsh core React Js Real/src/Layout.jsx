import { Outlet } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import CanonicalTag from "./Components/CanonicalTag/CanonicalTag";

const Layout = () => {
  return (
    <div>
      <CanonicalTag />
      <div className="bg-yellow_color">
        <Header />
      </div>
      <main className="">
        <Outlet />
      </main>
      <div className="bg-yellow_color">
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
