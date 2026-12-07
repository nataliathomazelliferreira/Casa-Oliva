import type { ImageAsset } from '../types/media'

type Scene = { id: string; title: string; caption: string; description: string; image: ImageAsset }
type Room = { id: string; title: string; image: ImageAsset }

export const cinematicScenes: readonly Scene[] = [
  {
    id: '01-ingredientes',
    title: 'Ingredientes',
    caption: 'Tudo começa com o essencial.',
    description: 'Farinha, ovos, tomates, manjericão e azeite sobre madeira escura, com luz lateral quente.',
    image: {
      path: 'cinematic/01-ingredientes.webp',
      alt: 'Farinha, ovos, tomates, manjericão e azeite sobre mesa de madeira escura.',
      status: 'pending'
    }
  },
  {
    id: '02-preparo',
    title: 'Preparo',
    caption: 'A tradição começa pelas mãos.',
    description: 'Mãos preparando massa fresca na mesma mesa, com farinha espalhada e luz lateral quente.',
    image: {
      path: 'cinematic/02-preparo.webp',
      alt: 'Mãos trabalhando massa fresca sobre uma mesa de madeira enfarinhada.',
      status: 'pending'
    }
  },
  {
    id: '03-transformacao',
    title: 'Transformação',
    caption: 'O tempo transforma o simples.',
    description: 'A massa é cortada em tiras de tagliatelle sobre a mesma superfície de madeira.',
    image: {
      path: 'cinematic/03-transformacao.webp',
      alt: 'Massa fresca sendo cortada em tiras de tagliatelle sobre a madeira.',
      status: 'pending'
    }
  },
  {
    id: '04-prato-final',
    title: 'Prato final',
    caption: 'Da nossa cozinha para a sua mesa.',
    description: 'Tagliatelle al pomodoro com manjericão e parmesão em cerâmica clássica, sobre a mesma mesa.',
    image: {
      path: 'cinematic/04-prato-final.webp',
      alt: 'Tagliatelle ao molho de tomate com manjericão e parmesão em prato de cerâmica.',
      status: 'pending'
    }
  }
]

export const restaurantGallery: readonly Room[] = [
  {
    id: 'salao-principal',
    title: 'Salão principal',
    image: {
      path: 'restaurant/salao-principal.webp',
      alt: 'Salão fictício com mesas de madeira, luz quente e toalhas quadriculadas em vermelho e creme.',
      status: 'pending'
    }
  },
  {
    id: 'mesa-posta',
    title: 'Mesa posta',
    image: {
      path: 'restaurant/mesa-posta.webp',
      alt: 'Mesa de madeira com toalha quadriculada, louça de cerâmica e talheres.',
      status: 'pending'
    }
  },
  {
    id: 'cozinha-artesanal',
    title: 'Cozinha artesanal',
    image: {
      path: 'restaurant/cozinha-artesanal.webp',
      alt: 'Bancada da cozinha fictícia com utensílios de preparo de massa e farinha.',
      status: 'pending'
    }
  }
]
