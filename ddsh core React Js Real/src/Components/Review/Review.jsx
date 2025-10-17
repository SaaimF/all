import React, { useState } from "react";
import Button from "../Button";
import ReviewCrousal from "./Components/ReviewCrousal";
import Inputfield from "../Inputfield";
import api from "../../Api/AxiosInterceptor";
import ENDPOINTS from "../../Utils/Endpoints";
import { showToast } from "../toast";

const Review = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    pro_typ: "",
  });

  const [loading, setLoading] = useState(false);

  const errors = {};
  const touched = {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post({
        url: ENDPOINTS.GETANIDEA.POST,
        data: formData,
      });

      showToast({ message: response.message, isError: false });
      setFormData({
        
        name: "",
        phone: "",
        email: "",
        pro_typ: "",
      });
    } catch (error) {
      showToast({ message: error.message, isError: true });
      setLoading(false);
    }
  };

  return (
    <div className="md:w-full md:px-10 px-2 mx-auto z-10 relative overflow-hidden">
      <div className="absolute bg-[#323232] w-screen h-2/3 -z-[1] left-0 bottom-0" />
      <div className="w-full container mx-auto">
        {/* Review Section Start */}
        <div className="bg-yellow_color rounded-3xl md:p-8 p-4">
          <div>
            <p className="subheading text-white_color font-medium text-center">
              Trust We&lsquo;ve Earned
            </p>
            <p className="text2 text-white_color text-center">
              What Our Clients Says About Us
            </p>
          </div>
          <div className="py-4">
            <ReviewCrousal />
          </div>
        </div>
        {/* Review Section End */}

        {/* TouchForm Start */}
        <div className="flex items-center md:flex-row flex-col justify-between gap-4 md:py-6 py-4">
          {/* Text */}
          {/* <div className="text-white_color">
            <p className="text3">Let’s Talk</p>
            <p className="subheading">Got an Idea?</p>
            <h4 className="subheading font-medium">Let’s get in touch</h4>
            <p className="text3 mt-2">
              Let’s discuss your pro_typ and find out what we can do to provide
              value.
            </p>
          </div> */}

          {/* Form */}
          {/* <form onSubmit={handleSubmit} className="container w-full">
            <div className="text-white">
              <p>Enter your details below to get started.</p>
              <div className="md:mt-6 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Inputfield
                    Labelname="Your Full Name"
                    id="name"
                    name="name"
                    labelstyle="text-white_color pointer-events-none"
                    inputStyle="bg-transparent border-b border-white_color py-2 w-full"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    errors={errors.name}
                    touched={touched.name}
                  />
                  <Inputfield
                    Labelname="Your Phone"
                    id="phone"
                    name="phone"
                    labelstyle="text-white_color pointer-events-none"
                    inputStyle="bg-transparent border-b border-white_color py-2 w-full"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    errors={errors.phone}
                    touched={touched.phone}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <Inputfield
                    Labelname="Your Email Address"
                    id="email"
                    name="email"
                    labelstyle="text-white_color pointer-events-none"
                    inputStyle="bg-transparent border-b border-white_color py-2 w-full"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    errors={errors.email}
                    touched={touched.email}
                  />
                  <Inputfield
                    Labelname="Enter Project Type"
                    id="pro_typ"
                    name="pro_typ"
                    labelstyle="text-white_color pointer-events-none"
                    inputStyle="bg-transparent border-b border-white_color py-2 w-full"
                    value={formData.pro_typ}
                    onChange={(e) =>
                      setFormData({ ...formData, pro_typ: e.target.value })
                    }
                    errors={errors.pro_typ}
                    touched={touched.pro_typ}
                  />
                </div>

                <Button
                  type="submit"
                  btnname={loading ? "Loading..." : "Submit"}
                  btnStyle="border px-4 py-1 rounded-md text3 hover:bg-white_color hover:text-blue_color font-medium hover:border-blue_color transition-colors duration-500 ease-in-out"
                  divstyle="py-4"
                />
              </div>
            </div>
          </form> */}
          {/* Form End */}
        </div>
        {/* TouchForm End */}

        
      </div>
    </div>
  );
};

export default Review;
