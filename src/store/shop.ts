import { defineStore } from 'pinia'
import type { Shop } from '../types/shop'
import axios from '../plugins/axios'

export const useShopStore = defineStore('shop', {
  state: () => ({
    shop: [] as Shop[]
  }),
  actions: {
    async fetchShops(){
      try {
        const res = await axios.get('shop/')
        this.shop = res.data
      } catch (error: any) {
        throw new Error(error)
      }
    }
  }
})
