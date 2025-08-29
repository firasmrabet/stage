
  import axios from 'axios';
  import CryptoJS from 'crypto-js';

  const axiosInstance = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    timeout: 5000,
  });
  function encryptData(data, secretKey) {
    return CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();
  }
  axiosInstance.interceptors.request.use((config) => {
    const secretKey = '34cf2a254007830cdd541ae695ceb336c9e67fa57ffefbc58fb5258279b93949'; 
    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
      config.data = encryptData(config.data, secretKey);

    } else {
      config.headers['Content-Type'] = 'application/json';
    }
    return config;
  }, (error) => {
    return Promise.reject(error);
  });

  export default axiosInstance;
