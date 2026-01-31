import { Listing, User, UserType, ForumPost } from './types';

export const MOCK_USER: User = {
  id: 'google-oauth2|123456789',
  name: 'Alex García',
  email: 'alex.garcia@gmail.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  type: UserType.BASIC,
  reputation: 4.9,
  bio: 'Buscando alquileres asequibles. Miembro de la comunidad desde 2024.',
  verified: true,
  reviews: [
    { id: 'r1', authorName: 'Propietario Centro', rating: 5, comment: 'Inquilino ejemplar, siempre paga a tiempo.', date: '2024-01-15' }
  ]
};

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1', title: 'Estudio Reformado - Metro Directo', location: 'Madrid, Usera', price: 425,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
    description: 'Estudio moderno recién reformado. Ideal para una persona sola o estudiante.',
    bedrooms: 0, bathrooms: 1, sqMeters: 30, hostId: 'h1', hostName: 'Pedro Soler',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro', hostReputation: 4.8,
    tags: ['Barato', 'Nuevo', 'Luminoso']
  },
  {
    id: '2', title: 'Habitación Suite en Piso Joven', location: 'Barcelona, Nou Barris', price: 350,
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800',
    description: 'Habitación muy amplia en piso compartido con gente joven. Todos los gastos incluidos.',
    bedrooms: 1, bathrooms: 1, sqMeters: 20, hostId: 'h2', hostName: 'Laura G.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Laura', hostReputation: 4.5,
    tags: ['Gastos Incluidos', 'Jóvenes']
  },
  {
    id: '3', title: 'Apartamento de 2 Dormitorios', location: 'Valencia, Torrefiel', price: 550,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
    description: 'Piso completo para entrar a vivir. Zona tranquila con supermercados.',
    bedrooms: 2, bathrooms: 1, sqMeters: 70, hostId: 'h3', hostName: 'Carmen Ruiz',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carmen', hostReputation: 4.2,
    tags: ['Familia', 'Exterior']
  },
  {
    id: '4', title: 'Bajo con Jardín Comunitario', location: 'Málaga, El Palo', price: 480,
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=800',
    description: 'A 5 minutos de la playa. Ideal para amantes del mar.',
    bedrooms: 1, bathrooms: 1, sqMeters: 45, hostId: 'h4', hostName: 'Dani Costa',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dani', hostReputation: 4.9,
    tags: ['Playa', 'Terraza']
  },
  {
    id: '5', title: 'Piso Estudiantes - Cartuja', location: 'Granada, Centro', price: 320,
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=800',
    description: 'La opción más económica. Cerca de todas las facultades.',
    bedrooms: 2, bathrooms: 1, sqMeters: 60, hostId: 'h5', hostName: 'Rosa Mir',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rosa', hostReputation: 4.0,
    tags: ['Chollo', 'Estudiantes']
  },
  {
    id: '6', title: 'Loft Moderno en el Puerto', location: 'Vigo, Berbés', price: 500,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800',
    description: 'Espacio abierto con techos altos. Recién pintado.',
    bedrooms: 1, bathrooms: 1, sqMeters: 55, hostId: 'h6', hostName: 'Santi V.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Santi', hostReputation: 4.7,
    tags: ['Diseño', 'Puerto']
  },
  {
    id: '7', title: 'Ático con Terraza Privada', location: 'Alicante, Centro', price: 590,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    description: 'Pequeño ático pero con una terraza espectacular de 20m2.',
    bedrooms: 1, bathrooms: 1, sqMeters: 40, hostId: 'h7', hostName: 'Marc T.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marc', hostReputation: 4.6,
    tags: ['Terraza', 'Ático']
  },
  {
    id: '8', title: 'Piso Amplio San José', location: 'Zaragoza, San José', price: 460,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    description: 'Tres habitaciones. Ideal para compartir entre trabajadores o estudiantes.',
    bedrooms: 3, bathrooms: 1, sqMeters: 85, hostId: 'h8', hostName: 'Inma L.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Inma', hostReputation: 4.3,
    tags: ['Compartir', 'Grande']
  },
  {
    id: '9', title: 'Apartamento Barrio del Carmen', location: 'Murcia, Centro', price: 410,
    image: 'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&q=80&w=800',
    description: 'Ubicación inmejorable. Todo exterior y muy luminoso.',
    bedrooms: 1, bathrooms: 1, sqMeters: 50, hostId: 'h9', hostName: 'Fran J.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fran', hostReputation: 4.1,
    tags: ['Luz', 'Centro']
  },
  {
    id: '10', title: 'Casita con Encanto', location: 'Córdoba, Judería', price: 520,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
    description: 'Vivienda tradicional en patio cordobés. Fresquita y tranquila.',
    bedrooms: 1, bathrooms: 1, sqMeters: 55, hostId: 'h10', hostName: 'Pilar S.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pilar', hostReputation: 5.0,
    tags: ['Patio', 'Fresco']
  },
  {
    id: '11', title: 'Estudio Loft Deusto', location: 'Bilbao, Deusto', price: 650,
    image: 'https://images.unsplash.com/photo-1537726235470-8504e3beef77?auto=format&fit=crop&q=80&w=800',
    description: 'Cerca de la uni. Todo en un ambiente, moderno y funcional.',
    bedrooms: 0, bathrooms: 1, sqMeters: 38, hostId: 'h11', hostName: 'Unai B.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Unai', hostReputation: 4.8,
    tags: ['Universidad', 'Loft']
  },
  {
    id: '12', title: 'Piso Vistas a la Montaña', location: 'Oviedo, La Florida', price: 440,
    image: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80&w=800',
    description: 'Zona nueva con todos los servicios. Vistas despejadas.',
    bedrooms: 2, bathrooms: 1, sqMeters: 72, hostId: 'h12', hostName: 'Sonia K.',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sonia', hostReputation: 4.4,
    tags: ['Vistas', 'Barrio Nuevo']
  }
];

export const FORUM_POSTS: ForumPost[] = [
  {
    id: 'p1', author: 'LegalCASA+', title: '¿Qué es el seguro de impago?',
    content: 'Explicamos por qué CASA+ protege tanto al inquilino como al propietario.',
    likes: 245, replies: 45, isLegal: true
  },
  {
    id: 'p2', author: 'Inquilino Feliz', title: 'Mi experiencia pagando la comunidad',
    content: 'Es súper cómodo no tener que ir al banco cada mes.',
    likes: 89, replies: 12, isLegal: false
  }
];