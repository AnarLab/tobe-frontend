import { defineStore } from 'pinia'
// import artists from '../constants/artists'
import type { Artist, ArtistForHome } from '../types/artists'
import axios from '../plugins/axios'

export const useArtistsStore = defineStore('artists', {
  state: () => ({
    artists: [] as Artist[],
    artistsForHome: [] as ArtistForHome[]
  }),
  actions: {
    async fetchArtists(){
      try {
        const res = await axios.get('artists/')
        this.artists = res.data
      } catch (error: any) {
        throw new Error(error)
      }
    },
    async fetchArtistsForHome(){
      try {
        const res = await axios.get('artists-for-home/')
        this.artistsForHome = res.data
      } catch (error: any) {
        throw new Error(error)
      }
    }
  }
})
