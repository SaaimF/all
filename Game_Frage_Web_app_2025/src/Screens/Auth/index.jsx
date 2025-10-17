import React, { useState } from 'react'
import Inputfield from '../../Components/Inputfield'
import PasswordInput from '../../Components/PasswordInput'
import Checkbox from '../../Components/Checkbox'
import Button from '../../Components/Button'
import { IMAGES } from '../../Utils/images'
import { loginAdmin } from './components/AuhtFunction'
import { useNavigate } from 'react-router-dom'
import ButtonSpinner from '../../Components/ButtonSpinner'

const SignIn = () => {
    const [isChecked, setIsChecked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await loginAdmin(formData, setIsLoading);

            // Handle successful login
            if (response) {
                navigate("/");
            }
        } catch (error) {
            console.error("Login failed:", error);
        }
    }
    return (
        <div className='w-full flex md:flex-row flex-col items-center justify-center gap-0'>

            <div className='p-2'>
                <img
                    src={IMAGES.LOGINANIME}
                    alt={IMAGES.LOGINANIME}
                    className='md:h-[900px] object-contain '
                />
            </div>

            <div className='md:p-6 p-2 lg:w-[40%] w-full'>

                <div className=''>
                    <p className='sub-heading font-bold font-urbanist text-lightGray'>Welcome to 👋</p>
                    <div className='w-fit lg:translate-x-48 md:translate-x-32 translate-x-28'>
                        <p className='uppercase pre-heading font-bold font-vampire bg-gradient-to-r from-yellow via-goldenrod to-moonGlow text-transparent bg-clip-text'>GameForge</p>
                    </div>
                    <span className='text-lightGray text-center mx-auto heading4 font-semibold'>Aplikasi terbaik untuk memenuhi kebutuhan bermain Game anda !</span>
                    <p className='text-lightGray heading1 font-rubik font-semibold'>Login</p>
                    <p className='text-lightGray text1 font-openSans font-semibold'>Forgot your password?</p>
                </div>


                <form onSubmit={handleSubmit} className='py-6 w-full'>
                    <div className='flex flex-col items-center md:gap-0 gap-2 justify-center w-full'>

                        <Inputfield
                            type="text"
                            placeholder="Email"
                            labelstyle="text-lightGray text1 font-openSans font-semibold"
                            inputStyle="w-full md:h-[50px] h-[40px] text1 text-[#A8A8A8] font-inter font-meidum border border-[#A8A8A8] rounded-lg px-4 outline-none"
                            divstyle="md:mb-4 w-full"
                            name="email"
                            htmlFor="email"
                            id="email"
                            disabled={false}
                            maxLength={50}
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <PasswordInput
                            type="password"
                            placeholder="Password"
                            labelstyle="text-lightGray text1 font-openSans font-semibold"
                            inputStyle="md:h-[50px] w-full h-[40px] text1 text-[#A8A8A8] font-inter font-meidum border border-[#A8A8A8] rounded-lg px-4 outline-none"
                            divstyle="md:mb-4 w-full md:h-[50px] h-[40px]"
                            innerdiv={`w-full`}
                            name="password"
                            htmlFor="password"
                            id="password"
                            disabled={false}
                            maxLength={50}
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className='md:py-4 py-3'>
                        <Checkbox
                            label="Keep me logged in"
                            color="#A8A8A8"
                            checked={isChecked}
                            onChange={() => setIsChecked(!isChecked)}
                        />
                    </div>

                    <div className='md:py-4 py-2'>

                            <ButtonSpinner loading={isLoading} type='submit'>
                                <Button
                                    type="submit"
                                    btnname={`LOGIN`}
                                    btnStyle={`text-blackColor text1 ${!isChecked ? "cursor-not-allowed" : "cursor-pointer"} font-rubik font-semibold w-full flex items-center justify-start `}
                                    divstyle={`w-full md:h-[50px] h-[30px] bg-gradient-to-r from-yellow via-goldenrod to-yellow rounded-lg`}
                                    imagediv={`flex items-center justify-between px-4`}
                                    imageStyle={`md:w-[20px] w-[15px] h-[15px] md:h-[20px]`}
                                    image={IMAGES.ARROWRIGHTICON}
                                    disabled={!isChecked}
                                />
                            </ButtonSpinner>
                        
                    </div>

                    <div className='md:py-4 py-2'>
                        <p className='text1 font-openSans font-semibold text-lightGray lg:w-[70%]'>By clicking 'Log In' you agree to our website Terms & Conditions.</p>
                    </div>

                </form>


            </div>

        </div>
    )
}

export default SignIn