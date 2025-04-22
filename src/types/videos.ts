import type {Artist} from './artists'

export type Video = {
  id: number;
  title: string;
  image: string;
  url: string;
  artist: Artist;
}