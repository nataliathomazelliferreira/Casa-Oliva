import type { Photograph } from '../types/media'

type Scene = { id: string; title: string; caption: string; description: string; image: Photograph }
type Room = { id: string; title: string; image: Photograph }

export const cinematicScenes: readonly Scene[] = [
  {
    id: '01-ingredientes',
    title: 'Ingredientes',
    caption: 'Tudo começa com o essencial.',
    description: 'Farinha, ovos, tomates, manjericão e azeite sobre madeira escura, com luz lateral quente.',
    image: {
      path: 'cinematic/01-ingredientes.webp',
      alt: 'Farinha, ovos, tomates, manjericão e azeite sobre uma mesa de madeira escura.',
      width: 1672,
      height: 941,
      status: 'available'
    }
  },
  {
    id: '02-preparo',
    title: 'Preparo',
    caption: 'A tradição começa pelas mãos.',
    description: 'Mãos preparando massa fresca na mesma mesa, com farinha espalhada e luz lateral quente.',
    image: {
      path: 'cinematic/02-preparo.webp',
      alt: 'Duas mãos sovam a massa numa mesa de madeira enfarinhada.',
      width: 1672,
      height: 941,
      status: 'available'
    }
  },
  {
    id: '03-transformacao',
    title: 'Transformação',
    caption: 'O tempo transforma o simples.',
    description: 'A massa é cortada em tiras de tagliatelle sobre a mesma superfície de madeira.',
    image: {
      path: 'cinematic/03-transformacao.webp',
      alt: 'Uma mão recolhe tiras de massa fresca ao lado de um cilindro de corte.',
      width: 1672,
      height: 941,
      status: 'available'
    }
  },
  {
    id: '04-prato-final',
    title: 'Prato final',
    caption: 'Da nossa cozinha para a sua mesa.',
    description: 'Tagliatelle al pomodoro com manjericão e parmesão em cerâmica clássica, sobre a mesma mesa.',
    image: {
      path: 'cinematic/04-prato-final.webp',
      alt: 'Tagliatelle com molho vermelho, manjericão e queijo ralado em prato de cerâmica.',
      width: 1672,
      height: 941,
      status: 'available'
    }
  }
]

export const restaurantGallery: readonly Room[] = [
  {
    id: 'salao-principal',
    title: 'Salão principal',
    image: {
      path: 'restaurant/salao-principal.webp',
      alt: 'Salão com arco de tijolos, mesas quadriculadas e luz quente.',
      width: 1122,
      height: 1402,
      status: 'available'
    }
  },
  {
    id: 'mesa-posta',
    title: 'Mesa posta',
    image: {
      path: 'restaurant/mesa-posta.webp',
      alt: 'Prato de cerâmica, talheres, taças e vela sobre toalha quadriculada.',
      width: 1122,
      height: 1402,
      status: 'available'
    }
  },
  {
    id: 'cozinha-artesanal',
    title: 'Cozinha artesanal',
    image: {
      path: 'restaurant/cozinha-artesanal.webp',
      alt: 'Massa fresca e rolo sobre a bancada, com panelas de cobre penduradas ao fundo.',
      width: 1122,
      height: 1402,
      status: 'available'
    }
  }
]
