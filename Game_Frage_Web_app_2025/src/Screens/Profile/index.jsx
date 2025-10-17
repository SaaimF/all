import React, { useState, useRef, useEffect } from 'react'
import Container from '../../Components/Container'
import PageHeader from '../../Components/PageHeader'
import Inputfield from '../../Components/Inputfield'
import Button from '../../Components/Button'
import { IMAGES } from '../../Utils/images'
import api from '../../api/AxiosInterceptor'
import ENDPOINTS from '../../Utils/Endpoints'
import { concateName } from '../../Utils/generalfunctions'
import { showToast } from '../../Components/ShowToast'

const Profile = () => {
  const fileInputRef = useRef(null)
  const userData = localStorage.getItem("user");
  const imgpath = import.meta.env.VITE_APP_BASE_URL;
  const user = JSON.parse(userData);
  const userId = user?.user?.id;
  const [profileData, setProfileData] = useState({})
  const [profileImage, setProfileImage] = useState('')
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    profileimage: '',
    presentaddrs: '',
    country: '',
    city: '',
    postalcode: '',
    permanentaddress: ""
  })

  const getUserById = async () => {
    try {
      const response = await api.get({ url: `${ENDPOINTS.GETUSERBYID.GET}/${userId}` });
      console.log("response", response?.user);

      const u = response?.user || {}
      setProfileData(u)
      setFormData({
        firstname: u.first_name || '',
        lastname: u.last_name || '',
        email: u.email || '',
        phone: u.phone || '',
        profileimage: u.profile_image || '',
        presentaddrs: u.present_addrs || '',
        country: u.country || '',
        city: u.city || '',
        postalcode: u.postal_code || '',
        permanentaddress: u.address || ''
      })
      setProfileImage(`${imgpath}${u.profile_image}` || '')
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUserById()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    setFormData({ ...formData, profileimage: file });
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB')
        return
      }
      const reader = new FileReader()
      reader.onload = (e) => {
        setProfileImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleSave = async () => {
    const payload = new FormData();

    payload.append("first_name", formData.firstname);
    payload.append("last_name", formData.lastname);
    payload.append("address", formData.permanentaddress);
    payload.append("present_addrs", formData.presentaddrs);
    payload.append("city", formData.city);
    payload.append("country", formData.country);
    payload.append("postal_code", formData.postalcode);
    payload.append("profile_image", formData.profileimage);

    try {
      const response = await api.put({
        url: ENDPOINTS.PROFILEUPDATE.PUT,
        data: payload, // 👈 yaha "data" hona chahiye
        config: {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      });

      if (response) {
        showToast({ isError: false, message: response?.message });
      }
    } catch (error) {
      showToast({
        isError: true,
        message: error.message,
      });
    }
  };




  return (
    <Container>
      <PageHeader pageName="My Profile" />

      <div className="bg-darkblues rounded-lg p-6">
        {/* Edit Profile Tab */}
        <div className="border-b border-gray-700 mb-6">
          <button className="text-yellow border-b-2 border-yellow pb-2 px-4 text-lg font-semibold">
            Edit Profile
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Profile Picture Section */}
          <div className="lg:w-1/3">
            <div className="flex flex-col items-center">
              <div className="relative inline-block group">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-2 border-gray-600 group-hover:border-yellow transition-colors duration-200"
                />

                {/* Upload Overlay */}
                <div
                  className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                  onClick={triggerFileInput}
                >
                  <div className="text-white text-center">
                    <svg className="w-8 h-8 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs">Upload</span>
                  </div>
                </div>

                {/* Edit Icon */}
                <div
                  className="absolute bottom-2 right-2 bg-yellow rounded-full p-2 cursor-pointer hover:bg-yellow/90 transition-colors duration-200"
                  onClick={triggerFileInput}
                >
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </div>

                {/* Loading Indicator */}
                {/* {isUploading && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow"></div>
                  </div>
                )} */}
              </div>

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {/* Upload Instructions */}
              <div className="mt-4 text-center">
                <p className="text-lightGray text-sm mb-2">Click to upload new photo</p>
                <p className="text-gray-500 text-xs">JPG, PNG or GIF (max. 5MB)</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <Inputfield
                  Labelname="First Name"
                  type="text"
                  name="firstname"
                  values={formData.firstname}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />
                <Inputfield
                  Labelname="Last Name"
                  type="text"
                  name="lastname"
                  values={formData.lastname}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />

                <Inputfield
                  Labelname="Email"
                  type="email"
                  name="email"
                  values={formData.email}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                  disabled
                />

                <Inputfield
                  Labelname="Date of Birth"
                  type="text"
                  name="dob"
                  values={formData?.dob || 'Not Spacified For Admin'}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                  innerDiv="relative"
                  disabled
                >
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </Inputfield>

                <Inputfield
                  Labelname="Permanent Address"
                  type="text"
                  name="presentaddrs"
                  values={formData?.presentaddrs}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />

                <Inputfield
                  Labelname="Postal Code"
                  type="text"
                  name="postalcode"
                  values={formData.postalcode}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <Inputfield
                  Labelname="User Name"
                  type="text"
                  name="userName"
                  values={formData?.firstname + " " + formData?.lastname || ''}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                  disabled
                />

                <Inputfield
                  Labelname="Password"
                  type="password"
                  name="password"
                  values={formData.password || 'password can not chage to this screen'}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                  disabled
                />

                <Inputfield
                  Labelname="Present Address"
                  type="text"
                  name="permanentaddress"
                  values={formData?.permanentaddress}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />

                <Inputfield
                  Labelname="City"
                  type="text"
                  name="city"
                  values={formData.city}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />

                <Inputfield
                  Labelname="Country"
                  type="text"
                  name="country"
                  values={formData.country}
                  onChange={handleInputChange}
                  inputStyle="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:border-yellow"
                  labelstyle="text-lightGray text-sm font-medium mb-2 block"
                  divstyle=""
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="mt-8 flex justify-end">
              <Button
                btnname="Save"
                onPress={handleSave}
                divstyle="bg-yellow hover:bg-yellow/90 text-black px-6 py-2 rounded-md font-semibold transition-colors duration-200"
                btnStyle=""
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Profile