import type { Shop } from "./shop";
export interface SocialLink {
  name: string;
  link: string;
}

export interface Playlist {
  title: string;
  created_year: number;
  image: string;
  link: string;
}

export interface YouTube {
  link: string;
  image: string;
}

export interface ArtistImage {
  image: string;
  x: string;
  y: string;
  moveY: number;
  zIndex: number;
  width: string;
}

export interface Artist {
  id: number;
  name: string;
  tag: string;
  socials: SocialLink[];
  backgroud_profie_img: string;
  playlists: Playlist[];
  tour_schedule_img: string;
  youtube: YouTube;
  artist_images: ArtistImage[];
  shops: Shop[];
} 



///////////////////////////////////
interface AnimaImage {
  id: number;
  image: string;
  x: string;
  y: string;
  moveY: number;
  zIndex: number;
  width: string;
  artist_for_home: number;
}
export interface ArtistForHome {
  id: number;
  images: string[]; //kerakmas
  artist: Artist;
  anima_images: AnimaImage[];
} 
