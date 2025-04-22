import type {Artist} from './artists'

export type Shop = {
  id: number;
  title: string;
  price: string;
  image1: string;
  image2: string;
  url: string;
  artist: Artist;
}