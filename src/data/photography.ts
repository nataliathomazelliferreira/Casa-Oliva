import type { Photograph } from '../types/media'

export type CinematicSceneData = {
  id: string
  title: string
  caption: string
  description: string
  image: Photograph
  intro: {
    chapter: string
    detail: string
    enter: number
    exit: number
    scale: [number, number]
    drift: [number, number]
    focalPoint: string
  }
}
type Room = { id: string; title: string; image: Photograph }

export const cinematicScenes: readonly CinematicSceneData[] = [
  {
    id: '01-ingredientes',
    title: 'Ingredientes',
    caption: 'Tudo começa com o essencial.',
    description: 'Farinha, ovos, tomates, manjericão e azeite sobre madeira escura, com luz lateral quente.',
    intro: {
      chapter: 'Ingredientes',
      detail: 'Farinha, ovos frescos e ingredientes escolhidos com cuidado.',
      enter: 0,
      exit: 0.265,
      scale: [1.025, 1.085],
      drift: [-2, 5],
      focalPoint: '51% center'
    },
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
    intro: {
      chapter: 'Preparo',
      detail: 'Cada massa carrega o cuidado de um trabalho feito à mão.',
      enter: 0.16,
      exit: 0.51,
      scale: [1.065, 1.025],
      drift: [7, -4],
      focalPoint: '50% center'
    },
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
    intro: {
      chapter: 'Transformação',
      detail: 'Da delicadeza dos ingredientes nasce a riqueza de cada sabor.',
      enter: 0.405,
      exit: 0.765,
      scale: [1.035, 1.075],
      drift: [-6, 4],
      focalPoint: '66% center'
    },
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
    intro: {
      chapter: 'À mesa',
      detail: 'Massas artesanais. Tradição italiana. O prazer de estar à mesa.',
      enter: 0.66,
      exit: 1,
      scale: [1.085, 1.025],
      drift: [5, 0],
      focalPoint: '49% center'
    },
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
