import axios from 'axios'

const api = axios.create({
  baseURL: 'https://tobe.kz/api/',
  timeout: 10000
})

export default api
