export type ActiveTab =
  | 'inicio'
  | 'destaques'
  | 'localizacoes'
  | 'contato'
  | 'sobre'
  | 'cardapio';

export type Category = 'simples' | 'duplos' | 'nobres' | 'bebidas';

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  specLabel: string;
  isHighlight?: boolean;
  note?: string;
  ingredients?: string[];
  image?: string;
}

export interface CartItemOption {
  observation: string;
  selectedExtras?: ExtraOption[];
  removedIngredients?: string[];
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  options: CartItemOption;
  totalPrice: number;
}

export type OrderType = 'delivery' | 'pickup';

export type PaymentMethod = 'pix' | 'card' | 'cash';

export interface CustomerDetails {
  name: string;
  phone: string;
  orderType: OrderType;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
  paymentMethod: PaymentMethod;
  cashChangeFor?: string;
  notes: string;
}

export interface RestaurantConfig {
  name: string;
  whatsappNumber: string;
  displayPhone: string;
  email: string;
  address: string;
  addressFull: string;
  instagram: string;
  facebook: string;
  hours: {
    weekdays: string;
    saturdays: string;
    sundays: string;
  };
}
