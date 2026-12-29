import axios from 'axios';
import {API_BASE_URL} from '/src/lib/apiConfig';
import {getAccessToken,unauthorized} from '../../lib/auth';
const api=axios.create({baseURL:API_BASE_URL});
api.interceptors.request.use(config=>{const token=getAccessToken();if(token)config.headers.Authorization='Bearer '+token;return config;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401)unauthorized();return Promise.reject(e);});
export default api;
