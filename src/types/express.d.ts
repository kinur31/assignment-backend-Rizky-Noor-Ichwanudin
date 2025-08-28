import { Pengguna } from './types'; // Gantilah path sesuai dengan lokasi file Anda

declare module 'express' {
  interface Request {
    user?: Pengguna; // Menambahkan properti 'user' yang bertipe Pengguna
  }
}
