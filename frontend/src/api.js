//  Interceptors will intercept any request we send and will automatically add headers so that we dont have to write them a bunch of different times.
// Axios interceptors
import axios from "axios"
import { ACCESS_TOKEN } from "./constants"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem(ACCESS_TOKEN);
        if (token){
            config.headers.Authorization = `Bearer ${token}` 
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default api