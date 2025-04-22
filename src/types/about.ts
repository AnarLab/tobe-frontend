import type {Artist} from './artists'

export type About = {
  id: number;
  artist: Artist;
  image: string;
  description: string;
}