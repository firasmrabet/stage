import toast from "react-hot-toast";
import axiosInstance from ".";
import handleApiError from "./apiError";

export const send = async (payload) => {
    try {
      const response = await axiosInstance.post('/api/emails/send', payload, {
        timeout: 20000,
      });
      const { status, data } = response;
      console.log("Response:", response.data);
  
      if (status === 200) {
       toast.success(data.message);
      }
  
      return data;
    } catch (error) {
      handleApiError(error);
      toast.error(error.response?.data?.message || error.message);
      throw new Error(error.response?.data?.message || error.message);
    }
  };
  