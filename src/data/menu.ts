import type { Photograph } from '../types/media'

type MenuItem = {
  id: string
  name: string
  category: 'Massas longas' | 'Massas recheadas'
  price: number
  ingredients: readonly string[]
  description: string
  image: Photograph
}

// Pratos e preços fictícios, em reais.
export const menuItems: readonly MenuItem[] = [
  {
    id: 'tagliatelle-pomodoro',
    name: 'Tagliatelle al Pomodoro',
    category: 'Massas longas',
    price: 49.9,
    ingredients: [
      'Tomate',
      'Manjericão'
    ],
    description: 'Tiras de massa fresca envolvidas em molho de tomate e finalizadas com manjericão.',
    image: {
      path: 'menu/tagliatelle-pomodoro.webp',
      alt: 'Tagliatelle com molho de tomate, queijo ralado e folhas de manjericão em um prato de cerâmica.',
      width: 960,
      height: 720,
      status: 'available'
    }
  },
  {
    id: 'fettuccine-alfredo',
    name: 'Fettuccine Alfredo',
    category: 'Massas longas',
    price: 54.9,
    ingredients: [
      'Manteiga',
      'Parmesão'
    ],
    description: 'Fettuccine com molho de manteiga e parmesão.',
    image: {
      path: 'menu/fettuccine-alfredo.webp',
      alt: 'Fettuccine em molho cremoso claro com queijo ralado e folhas verdes no centro.',
      width: 960,
      height: 720,
      status: 'available'
    }
  },
  {
    id: 'pappardelle-ragu',
    name: 'Pappardelle al Ragù',
    category: 'Massas longas',
    price: 64.9,
    ingredients: [
      'Ragù de carne'
    ],
    description: 'Fitas largas de massa fresca servidas com ragù de carne.',
    image: {
      path: 'menu/pappardelle-ragu.webp',
      alt: 'Fitas largas de pappardelle cobertas com ragù de carne e queijo ralado.',
      width: 960,
      height: 720,
      status: 'available'
    }
  },
  {
    id: 'ravioli-ricotta',
    name: 'Ravioli di Ricotta',
    category: 'Massas recheadas',
    price: 59.9,
    ingredients: [
      'Ricota',
      'Espinafre',
      'Sálvia'
    ],
    description: 'Ravioli recheado de ricota e espinafre, finalizado com sálvia.',
    image: {
      path: 'menu/ravioli-ricotta.webp',
      alt: 'Ravioli com bordas onduladas, queijo ralado e folhas de sálvia.',
      width: 960,
      height: 720,
      status: 'available'
    }
  },
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti alla Carbonara',
    category: 'Massas longas',
    price: 59.9,
    ingredients: [
      'Ovos',
      'Pecorino',
      'Guanciale'
    ],
    description: 'Spaghetti com molho de ovos e pecorino e pedaços de guanciale.',
    image: {
      path: 'menu/spaghetti-carbonara.webp',
      alt: 'Spaghetti em molho cremoso com pedaços de guanciale e queijo ralado.',
      width: 960,
      height: 720,
      status: 'available'
    }
  },
  {
    id: 'tortellini-funghi',
    name: 'Tortellini ai Funghi',
    category: 'Massas recheadas',
    price: 64.9,
    ingredients: [
      'Cogumelos',
      'Molho cremoso'
    ],
    description: 'Tortellini de cogumelos servido com molho cremoso.',
    image: {
      path: 'menu/tortellini-funghi.webp',
      alt: 'Tortellini com cogumelos fatiados em molho cremoso.',
      width: 960,
      height: 720,
      status: 'available'
    }
  }
]
