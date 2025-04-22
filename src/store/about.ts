import { defineStore } from 'pinia'
// import artists from '../constants/artists'
import type { About } from '../types/about'
import axios from '../plugins/axios'

export const useAboutStore = defineStore('about', {
  state: () => ({
    about: [] as About[],
  }),
  actions: {
    async getAboutList(){
      try {
        const res = await axios.get('about/')
        this.about = res.data
      } catch (error: any) {
        throw new Error(error)
      }
    },
  }
})
