// Responsabilidad: aislar la comunicación con la API externa (Axios).
// Las pantallas no llaman a Axios directamente, llaman a este servicio.

import axios from 'axios';
import { CAT_IMAGE_BASE } from '../constants/theme';

const api = axios.create({
  baseURL: 'https://cataas.com',
  timeout: 10000,
});

const FAKE_USERS = [
  { username: 'whiskers.world', location: 'Buenos Aires, Argentina' },
  { username: 'mr.purrington', location: 'Tokyo, Japan' },
  { username: 'catlover_22', location: 'Paris, France' },
  { username: 'felix.theclub', location: 'Madrid, España' },
  { username: 'meow_diaries', location: 'New York, USA' },
  { username: 'tomcat_official', location: 'Berlin, Germany' },
  { username: 'paws.and.claws', location: 'Roma, Italia' },
  { username: 'kitty.gram', location: 'Bogotá, Colombia' },
  { username: 'siames_squad', location: 'Lisboa, Portugal' },
  { username: 'gato_callejero', location: 'Ciudad de México' },
];

const FAKE_CAPTIONS = [
  'Otro día difícil siendo tan adorable 🐾',
  'No me molesten, estoy durmiendo 😴',
  'La caja es mía. Toda mía.',
  'Hoy decidí ser el dueño de la casa 🏠',
  'Mirada de modelo profesional 📸',
  'Cazando sombras desde 2020',
  'Mi humano me ama, obvio',
  'Demasiado glamour para esta hora',
  'Siesta número 5 del día completada ✅',
  'Solo gatos pueden entenderme',
];

export async function fetchCatPosts(count = 12) {
  const response = await api.get(`/api/cats?limit=${count}`);
  const cats = response.data;

  return cats.map((cat, index) => {
    const user = FAKE_USERS[index % FAKE_USERS.length];
    return {
      id: cat.id || String(index),
      avatar: `${CAT_IMAGE_BASE}/cat/${cat.id}?width=100&height=100`,
      username: user.username,
      location: user.location,
      image: `${CAT_IMAGE_BASE}/cat/${cat.id}`,
      likes: Math.floor(Math.random() * 5000) + 50,
      caption: FAKE_CAPTIONS[index % FAKE_CAPTIONS.length],
      comments: generateFakeComments(),
      createdAt: '2026-06-2' + (index % 9),
    };
  });
}

function generateFakeComments() {
  const pool = [
    { user: 'ana.codes', text: 'Qué hermoso! 😍' },
    { user: 'juan_dev', text: 'Necesito uno así' },
    { user: 'martu_23', text: 'Jajajaj me mata la cara' },
    { user: 'pablo.rn', text: 'Top 1 gato del feed' },
  ];
  const amount = Math.floor(Math.random() * 3) + 1;
  return pool.slice(0, amount);
}