export const handleApiError = (error) => {
    if (error.response) {
      console.error('API call error response data:', error.response.data);
      console.error('API call error status:', error.response.status);
      console.error('API call error headers:', error.response.headers);
      return error.response;
    } else if (error.request) {
      console.error('API call error request:', error.request);
      return error.request;
    } else {
      console.error('API call error message:', error.message);
      return error.message;
    }
  };
  
  export default handleApiError;
  