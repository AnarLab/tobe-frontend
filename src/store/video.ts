import { defineStore } from 'pinia'
import type { Video } from '../types/videos'
import axios from '../plugins/axios'

export const useVideoStore = defineStore('videos', {
  state: () => ({
    videos: [] as Video[]
  }),
  actions: {
    async fetchVideos(){
      try {
        const res = await axios.get('video/')
        this.videos = res.data
        console.log('Videos fetched successfully')
      } catch (error: any) {
        throw new Error(error)
      }
    }
  }
})
