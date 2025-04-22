import type {Artist} from './artists'

export type Music = {
  id: number;
  title: string;
  image: string;
  url: string;
  artist: Artist;
}