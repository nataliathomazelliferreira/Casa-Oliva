import type { ImageAsset } from '../types/media'

type MenuItem = {
  id: string
  name: string
  category: 'Massas longas' | 'Massas recheadas'
  price: number
  ingredients: readonly string[]
  description: string
  image: ImageAsset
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
      alt: 'Tagliatelle com molho vermelho de tomate e folhas de manjericão.',
      status: 'pending'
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
      alt: 'Fettuccine em molho claro de manteiga e parmesão.',
      status: 'pending'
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
      alt: 'Pappardelle com fitas largas cobertas de ragù de carne.',
      status: 'pending'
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
      alt: 'Ravioli de ricota e espinafre com folhas de sálvia.',
      status: 'pending'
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
      alt: 'Spaghetti alla carbonara com guanciale e pecorino ralado.',
      status: 'pending'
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
      alt: 'Tortellini com cogumelos e molho cremoso.',
      status: 'pending'
    }
  }
]
