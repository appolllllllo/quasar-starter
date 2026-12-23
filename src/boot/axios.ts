import { defineBoot } from '#q-app'
import axios, { type AxiosInstance } from 'axios'

const api: AxiosInstance = axios.create({
  baseURL: '/'
})

export default defineBoot(({ app }) => {
  app.config.globalProperties.$axios = api
})

export { api }
