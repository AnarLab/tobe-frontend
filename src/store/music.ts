import { defineStore } from 'pinia'
import type { Music } from '../types/musics'
import axios from '../plugins/axios'

export const useMusicStore = defineStore('musics', {
  state: () => ({
    musics: [] as Music[] | []
  }),
  actions: {
    async fetchMusics(){
      try {
        const res = await axios.get('music/')
        this.musics = res.data
        console.log('Musics fetched successfully')
      } catch (error: any) {
        throw new Error(error)
      }
    }
  }
})
