import { Category, MenuItem, RestaurantConfig } from '../types';

export const INITIAL_RESTAURANT_CONFIG: RestaurantConfig = {
  name: 'Barbos Burguer',
  whatsappNumber: '558112345678',
  displayPhone: '(81) 1234-5678',
  email: 'contato@barbosburguer.com',
  address: 'R. da Aurora - Boa Vista, Recife - PE, 50030-230',
  addressFull: 'Rua da Aurora, Boa Vista, Recife - PE (Próximo ao Teatro do Parque)',
  instagram: '@barbosburguer',
  facebook: '/barbosburguer',
  hours: {
    weekdays: '11h às 22h',
    saturdays: '12h às 22h',
    sundays: '17h às 22h',
  },
};

export interface CategoryMeta {
  id: Category;
  title: string;
  subtitle: string;
  accent: 'amber' | 'orange' | 'red';
  summaryPrice: string;
}

export const MENU_CATEGORIES: CategoryMeta[] = [
  {
    id: 'simples',
    title: 'Simples',
    subtitle: 'Smash Bovino 90g no pão bola',
    accent: 'amber',
    summaryPrice: 'A partir de R$ 10,90',
  },
  {
    id: 'duplos',
    title: 'Duplos',
    subtitle: '2 Smash Bovino 90g no pão bola',
    accent: 'orange',
    summaryPrice: 'A partir de R$ 15,90',
  },
  {
    id: 'nobres',
    title: 'Nobres',
    subtitle: 'Carne Bovina 180g no pão bola',
    accent: 'red',
    summaryPrice: 'A partir de R$ 17,90',
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    subtitle: 'Consultar o estabelecimento sobre os sabores disponíveis',
    accent: 'amber',
    summaryPrice: 'A partir de R$ 4,00',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // SIMPLES
  {
    id: 'barbos-bacon',
    name: 'Barbos Bacon',
    category: 'simples',
    description: 'Pão bola, Smash Bovino 90g, queijo cheddar, cebola no shoyu caramelizada, bacon e molho barbecue.',
    price: 12.90,
    specLabel: 'SMASH 90G',
    isHighlight: true,
    image: `${import.meta.env.BASE_URL}assets/aistudio/234283_12_vh65_b589ed3b.jpg`,
    ingredients: [
      'Pão bola',
      'Smash Bovino 90g',
      'Queijo cheddar',
      'Cebola no shoyu caramelizada',
      'Bacon',
      'Molho barbecue',
    ],
  },
  {
    id: 'barbos-burguer',
    name: 'Barbos Burguer',
    category: 'simples',
    description: 'Pão bola, Smash Bovino 90g, queijo cheddar, cebola roxa, alface e maionese caseira.',
    price: 10.90,
    specLabel: 'SMASH 90G',
    image: `${import.meta.env.BASE_URL}assets/aistudio/234284_11_l9wf_58648302.jpg`,
    ingredients: [
      'Pão bola',
      'Smash Bovino 90g',
      'Queijo cheddar',
      'Cebola roxa',
      'Alface',
      'Maionese caseira',
    ],
  },
  {
    id: 'barbos-egg',
    name: 'Barbos Egg',
    category: 'simples',
    description: 'Pão bola, Smash Bovino 90g, ovo, queijo mussarela, cebola roxa, alface e maionese caseira.',
    price: 11.90,
    specLabel: 'SMASH 90G',
    image: `${import.meta.env.BASE_URL}assets/aistudio/234302_17_9xn7_88e44014.jpg`,
    ingredients: [
      'Pão bola',
      'Smash Bovino 90g',
      'Ovo',
      'Queijo mussarela',
      'Cebola roxa',
      'Alface',
      'Maionese caseira',
    ],
  },

  // DUPLOS
  {
    id: 'duplo-barbos-bacon',
    name: 'Duplo Barbos Bacon',
    category: 'duplos',
    description: 'Pão bola, 2 Smash Bovino 90g, queijo cheddar, cebola no shoyu caramelizada, bacon e molho barbecue.',
    price: 16.90,
    specLabel: '2× SMASH 90G',
    isHighlight: true,
    image: `${import.meta.env.BASE_URL}assets/aistudio/234304_19_0j88_76e0cf40.jpg`,
    ingredients: [
      'Pão bola',
      '2 Smash Bovino 90g',
      'Queijo cheddar',
      'Cebola no shoyu caramelizada',
      'Bacon',
      'Molho barbecue',
    ],
  },
  {
    id: 'duplo-barbos-burguer',
    name: 'Duplo Barbos Burguer',
    category: 'duplos',
    description: 'Pão bola, 2 Smash Bovino 90g, queijo cheddar, cebola roxa, alface e maionese caseira.',
    price: 15.90,
    specLabel: '2× SMASH 90G',
    image: `${import.meta.env.BASE_URL}assets/aistudio/234281_13_4r2r_fbaa47a0.jpg`,
    ingredients: [
      'Pão bola',
      '2 Smash Bovino 90g',
      'Queijo cheddar',
      'Cebola roxa',
      'Alface',
      'Maionese caseira',
    ],
  },

  // NOBRES
  {
    id: 'barao-barbos',
    name: 'Barão Barbos',
    category: 'nobres',
    description: 'Pão bola, Carne Bovina 180g, queijo cheddar, cebola no shoyu caramelizada, bacon, molho barbecue e maionese caseira.',
    price: 18.90,
    specLabel: 'NOBRE 180G',
    isHighlight: true,
    image: `${import.meta.env.BASE_URL}assets/aistudio/234280_14_w9fy_ab8aa4ed.jpg`,
    ingredients: [
      'Pão bola',
      'Carne Bovina 180g',
      'Queijo cheddar',
      'Cebola no shoyu caramelizada',
      'Bacon',
      'Molho barbecue',
      'Maionese caseira',
    ],
  },
  {
    id: 'visconde-barbos',
    name: 'Visconde Barbos',
    category: 'nobres',
    description: 'Pão bola, Carne Bovina 180g, ovo, queijo mussarela, cebola roxa, molho barbecue, alface e maionese caseira.',
    price: 17.90,
    specLabel: 'NOBRE 180G',
    image: `${import.meta.env.BASE_URL}assets/aistudio/234303_18_pext_298f2ff3.jpg`,
    ingredients: [
      'Pão bola',
      'Carne Bovina 180g',
      'Ovo',
      'Queijo mussarela',
      'Cebola roxa',
      'Molho barbecue',
      'Alface',
      'Maionese caseira',
    ],
  },

  // BEBIDAS
  {
    id: 'refrigerante-lata-350ml',
    name: 'Refrigerante Lata 350ml',
    category: 'bebidas',
    description: 'Unidade 350ml. Consultar o estabelecimento sobre os sabores disponíveis.',
    price: 4.00,
    specLabel: 'LATA 350ML',
    image: `${import.meta.env.BASE_URL}assets/aistudio/refrigerante-lata-350ml_90f36078.jpg`,
    note: 'Consultar o estabelecimento sobre os sabores disponíveis.',
  },
  {
    id: 'refrigerante-1l',
    name: 'Refrigerante 1L',
    category: 'bebidas',
    description: 'Unidade 1L. Consultar o estabelecimento sobre os sabores disponíveis.',
    price: 7.00,
    specLabel: 'UNIDADE 1L',
    image: `${import.meta.env.BASE_URL}assets/aistudio/refrigerante-1l_fc416145.jpg`,
    note: 'Consultar o estabelecimento sobre os sabores disponíveis.',
  },
];
