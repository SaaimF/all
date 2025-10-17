import api from "../../../api/AxiosInterceptor";
import { showToast } from "../../../Components/ShowToast";
import ENDPOINTS from "../../../Utils/Endpoints";

export const loginAdmin = async (data, setIsLoading) => {
    setIsLoading(true);
    try {
        const response = await api.post({
            url: ENDPOINTS.AUTH.LOGIN,
            data
        });
        if (response) {
            showToast({
                message: response?.message,
                isError: false,
            });
            localStorage.setItem("token", response.accessToken);
            localStorage.setItem("user", JSON.stringify(response));
            return response; // Return the response
        }
    } catch (error) {
        showToast({
            message: error?.message || "Something went wrong",
            isError: true,
        });
        setIsLoading(false);
        throw error; // Re-throw error for handling in component
    } finally {
        setIsLoading(false);
    }
}