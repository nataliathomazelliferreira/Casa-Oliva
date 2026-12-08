import type { Photograph } from '../types/media'

export type MenuItem = {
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
    ingredients: ['Farinha', 'Ovos', 'Tomates', 'Manjericão', 'Azeite', 'Parmesão'],
    description: 'Massa fresca artesanal com molho de tomates, manjericão e parmesão.',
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
    ingredients: ['Farinha', 'Ovos', 'Manteiga', 'Parmesão'],
    description: 'Massa artesanal envolvida em um delicado molho de manteiga e parmesão.',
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
    ingredients: ['Farinha', 'Ovos', 'Carne', 'Tomates', 'Ervas'],
    description: 'Tiras largas de massa fresca acompanhadas de ragù de carne cozido lentamente.',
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
    ingredients: ['Farinha', 'Ovos', 'Ricota', 'Espinafre', 'Manteiga', 'Sálvia'],
    description: 'Massa recheada com ricota e espinafre, finalizada com manteiga e sálvia.',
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
    ingredients: ['Massa artesanal', 'Ovos', 'Pecorino', 'Guanciale', 'Pimenta-do-reino'],
    description: 'Massa artesanal preparada com ovos, pecorino, guanciale e pimenta-do-reino.',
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
    ingredients: ['Farinha', 'Ovos', 'Cogumelos', 'Creme', 'Ervas'],
    description: 'Massa recheada acompanhada de cogumelos e molho cremoso.',
    image: {
      path: 'menu/tortellini-funghi.webp',
      alt: 'Tortellini com cogumelos fatiados em molho cremoso.',
      width: 960,
      height: 720,
      status: 'available'
    }
  }
]

const prices = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatMenuPrice(price: number) {
  return prices.format(price)
}
