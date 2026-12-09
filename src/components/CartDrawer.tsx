import React, { useState } from 'react';
import { CartItem, CustomerDetails, RestaurantConfig } from '../types';
import { BrandItemGraphic } from './BrandItemGraphic';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Send,
  ShoppingCart,
  MapPin,
  CreditCard,
  DollarSign,
  QrCode,
  Check,
  AlertCircle,
  ArrowLeft,
  Phone,
  User,
  Home,
  Navigation,
  FileText,
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  config: RestaurantConfig;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  config,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>('');
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    orderType: 'delivery',
    street: '',
    number: '',
    neighborhood: '',
    complement: '',
    reference: '',
    paymentMethod: 'pix',
    cashChangeFor: '',
    notes: '',
  });
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFee = customer.orderType === 'delivery' ? 5.0 : 0.0;
  const grandTotal = subtotal + deliveryFee;

  const buildWhatsAppUrl = () => {
    let text = `*NOVO PEDIDO - BARBOS BURGUER*\n\n`;
    text += `*CLIENTE:* ${customer.name}\n`;
    text += `*TELEFONE:* ${customer.phone}\n`;
    text += `*TIPO DE PEDIDO:* ${
      customer.orderType === 'delivery' ? 'ENTREGA (DELIVERY)' : 'RETIRADA NO BALCÃO'
    }\n`;

    if (customer.orderType === 'delivery') {
      text += `*ENDEREÇO DE ENTREGA:*\n`;
      text += `• Rua: ${customer.street}, Nº ${customer.number}\n`;
      text += `• Bairro: ${customer.neighborhood}\n`;
      if (customer.complement) text += `• Complemento: ${customer.complement}\n`;
      if (customer.reference) text += `• Referência: ${customer.reference}\n`;
    } else {
      text += `*RETIRADA:* ${config.addressFull}\n`;
    }

    text += `\n*ITENS DO PEDIDO:*\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.quantity}x ${item.menuItem.name}* - R$ ${item.totalPrice
        .toFixed(2)
        .replace('.', ',')}\n`;
      if (item.options?.observation) {
        text += `   • Obs: ${item.options.observation}\n`;
      }
    });

    text += `\n*RESUMO DO VALOR:*\n`;
    text += `• Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    if (customer.orderType === 'delivery') {
      text += `• Taxa de Entrega: R$ ${deliveryFee.toFixed(2).replace('.', ',')}\n`;
    }
    text += `*TOTAL DO PEDIDO: R$ ${grandTotal.toFixed(2).replace('.', ',')}*\n\n`;

    text += `*FORMA DE PAGAMENTO:* `;
    if (customer.paymentMethod === 'pix') text += `PIX\n`;
    else if (customer.paymentMethod === 'card') text += `CARTÃO (CRÉDITO/DÉBITO)\n`;
    else if (customer.paymentMethod === 'cash') {
      text += `DINHEIRO ${
        customer.cashChangeFor ? `(Troco para R$ ${customer.cashChangeFor})` : '(Sem troco)'
      }\n`;
    }

    if (customer.notes.trim()) {
      text += `\n*OBSERVAÇÃO GERAL:* ${customer.notes}\n`;
    }

    text += `\nObrigado! Aguardo a confirmação do pedido.`;

    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSendWhatsAppOrder = () => {
    if (!customer.name.trim()) {
      setValidationError('Por favor, informe o seu nome completo.');
      return;
    }
    if (!customer.phone.trim()) {
      setValidationError('Por favor, informe seu telefone / WhatsApp de contato.');
      return;
    }
    if (customer.orderType === 'delivery') {
      if (!customer.street.trim() || !customer.number.trim() || !customer.neighborhood.trim()) {
        setValidationError('Por favor, preencha rua, número e bairro para entrega.');
        return;
      }
    }
    setValidationError(null);

    const whatsappUrl = buildWhatsAppUrl();
    setLastWhatsappUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="bg-[#FAF5EB] dark:bg-zinc-950 text-zinc-950 dark:text-white w-full max-w-lg h-full flex flex-col border-l border-[#D4C7B2] dark:border-zinc-800 shadow-2xl sm:rounded-l-[20px] overflow-hidden">
        {/* Header */}
        <div className="bg-[#C8102E] dark:bg-zinc-900 p-4 sm:p-5 text-white flex items-center justify-between border-b border-[#9E0B22] dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-5 h-5 text-white dark:text-amber-400 shrink-0" />
            <div>
              <h2
                id="cart-drawer-title"
                className="font-brand text-2xl uppercase tracking-wider leading-none"
              >
                {step === 'cart' && 'Seu Carrinho'}
                {step === 'checkout' && 'Finalizar Pedido'}
                {step === 'success' && 'Pedido Pronto'}
              </h2>
              <span className="text-xs text-red-100 dark:text-zinc-400 font-medium">
                {cart.length} {cart.length === 1 ? 'item selecionado' : 'itens selecionados'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-[10px] bg-[#A60D26] hover:bg-[#8E0A20] border border-white/25 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:border-zinc-700 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400"
            aria-label="Fechar carrinho"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: CART ITEMS LIST */}
        {step === 'cart' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {cart.length === 0 ? (
              <div className="text-center py-14 space-y-4">
                <div className="w-16 h-16 bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 rounded-[16px] flex items-center justify-center mx-auto text-[#C8102E] dark:text-amber-400">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-brand text-2xl text-zinc-950 dark:text-white uppercase">
                    Seu carrinho está vazio
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-xs mx-auto">
                    Escolha seus hambúrgueres e bebidas no cardápio para montar seu pedido.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-6 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                >
                  Voltar ao cardápio
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center bg-[#FFFDF9] dark:bg-zinc-900 px-3.5 py-2.5 rounded-[10px] border border-[#E5DAC7] dark:border-zinc-800 text-xs">
                  <span className="text-zinc-600 dark:text-zinc-400">Itens no pedido</span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="min-h-[36px] px-2 text-[#B91C1C] hover:text-[#9E0B22] dark:text-red-400 dark:hover:text-red-300 font-semibold inline-flex items-center gap-1.5 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Limpar carrinho</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.cartItemId}
                      className="bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-3.5 rounded-[16px] space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <BrandItemGraphic
                          category={item.menuItem.category}
                          specLabel={item.menuItem.specLabel || item.menuItem.category.toUpperCase()}
                          itemName={item.menuItem.name}
                          image={item.menuItem.image}
                          compact
                        />

                        <div className="flex-1 min-w-0">
                          <h4 className="font-brand text-lg text-zinc-950 dark:text-white leading-snug uppercase tracking-wide">
                            {item.menuItem.name}
                          </h4>
                          <span className="font-numeric font-extrabold text-base text-[#B91C1C] dark:text-amber-400 block mt-0.5">
                            R$ {item.totalPrice.toFixed(2).replace('.', ',')}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          className="w-11 h-11 rounded-[10px] text-zinc-500 hover:text-[#B91C1C] hover:bg-[#FAF5EB] dark:text-zinc-400 dark:hover:text-red-400 dark:hover:bg-zinc-950 flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                          aria-label={`Remover ${item.menuItem.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.options?.observation && (
                        <div className="bg-[#FAF5EB] dark:bg-zinc-950 px-3 py-2 rounded-[10px] text-xs text-zinc-700 dark:text-zinc-300 border border-[#E5DAC7] dark:border-zinc-800">
                          <strong className="text-[#B91C1C] dark:text-amber-400">Observação:</strong> {item.options.observation}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-[#E5DAC7] dark:border-zinc-800">
                        <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">Quantidade</span>
                        <div className="flex items-center bg-[#FAF5EB] dark:bg-zinc-950 border border-[#E5DAC7] dark:border-zinc-800 rounded-[10px] p-1 gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                            className="w-9 h-9 rounded-[8px] hover:bg-white dark:hover:bg-zinc-800 text-zinc-950 dark:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                            aria-label="Diminuir quantidade"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-numeric font-extrabold text-base text-[#B91C1C] dark:text-amber-400 px-1.5">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                            className="w-9 h-9 rounded-[8px] bg-white hover:bg-zinc-100 border border-[#E5DAC7] dark:border-transparent dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-950 dark:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                            aria-label="Aumentar quantidade"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === 'checkout' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {validationError && (
              <div
                role="alert"
                className="bg-red-50 border border-[#C8102E] text-[#9E0B22] dark:bg-red-950/90 dark:border-red-500 dark:text-red-100 p-3.5 rounded-[10px] text-xs font-semibold flex items-center gap-2.5"
              >
                <AlertCircle className="w-5 h-5 text-[#C8102E] dark:text-red-400 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* 1. Order Type */}
            <div className="space-y-2.5 bg-[#FFFDF9] dark:bg-zinc-900 p-4 rounded-[16px] border border-[#E5DAC7] dark:border-zinc-800">
              <span className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-wider block">
                1. Tipo de Pedido
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, orderType: 'delivery' })}
                  className={`min-h-[68px] p-3 rounded-[10px] text-xs font-bold uppercase flex flex-col items-center justify-center gap-1 transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                    customer.orderType === 'delivery'
                      ? 'bg-[#C8102E] border-[#C8102E] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-zinc-950'
                      : 'bg-[#FAF5EB] border-[#E5DAC7] text-zinc-800 hover:border-[#C8102E] dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Entrega</span>
                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      customer.orderType === 'delivery'
                        ? 'text-red-50 dark:text-zinc-900'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Taxa R$ 5,00
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, orderType: 'pickup' })}
                  className={`min-h-[68px] p-3 rounded-[10px] text-xs font-bold uppercase flex flex-col items-center justify-center gap-1 transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                    customer.orderType === 'pickup'
                      ? 'bg-[#C8102E] border-[#C8102E] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-zinc-950'
                      : 'bg-[#FAF5EB] border-[#E5DAC7] text-zinc-800 hover:border-[#C8102E] dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Retirar no Balcão</span>
                  <span
                    className={`text-[11px] font-semibold ${
                      customer.orderType === 'pickup'
                        ? 'text-red-50 dark:text-zinc-900'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Sem taxa
                  </span>
                </button>
              </div>
            </div>

            {/* 2. Contact Details */}
            <div className="space-y-3 bg-[#FFFDF9] dark:bg-zinc-900 p-4 rounded-[16px] border border-[#E5DAC7] dark:border-zinc-800">
              <span className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-wider block">
                2. Seus Dados
              </span>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold mb-1 flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5 text-[#B91C1C] dark:text-amber-400" />
                  <span>Nome Completo *</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  placeholder="Ex: João Silva"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white placeholder-zinc-500 focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold mb-1 flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B91C1C] dark:text-amber-400" />
                  <span>Telefone / WhatsApp *</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  placeholder="Ex: (81) 98765-4321"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white placeholder-zinc-500 focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                />
              </div>
            </div>

            {/* 3. Delivery Address */}
            {customer.orderType === 'delivery' && (
              <div className="space-y-3 bg-[#FFFDF9] dark:bg-zinc-900 p-4 rounded-[16px] border border-[#E5DAC7] dark:border-zinc-800">
                <span className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Navigation className="w-4 h-4" />
                  <span>3. Endereço de Entrega</span>
                </span>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <label htmlFor="checkout-street" className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold block mb-1">
                      Rua / Avenida *
                    </label>
                    <input
                      id="checkout-street"
                      type="text"
                      placeholder="Ex: Rua da Aurora"
                      value={customer.street}
                      onChange={(e) => setCustomer({ ...customer, street: e.target.value })}
                      className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-number" className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold block mb-1">
                      Número *
                    </label>
                    <input
                      id="checkout-number"
                      type="text"
                      placeholder="Ex: 123"
                      value={customer.number}
                      onChange={(e) => setCustomer({ ...customer, number: e.target.value })}
                      className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="checkout-neighborhood" className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold block mb-1">
                      Bairro *
                    </label>
                    <input
                      id="checkout-neighborhood"
                      type="text"
                      placeholder="Ex: Boa Vista"
                      value={customer.neighborhood}
                      onChange={(e) => setCustomer({ ...customer, neighborhood: e.target.value })}
                      className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-complement" className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold block mb-1">
                      Complemento
                    </label>
                    <input
                      id="checkout-complement"
                      type="text"
                      placeholder="Ex: Apt 402"
                      value={customer.complement}
                      onChange={(e) => setCustomer({ ...customer, complement: e.target.value })}
                      className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-reference" className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold block mb-1">
                    Ponto de Referência
                  </label>
                  <input
                    id="checkout-reference"
                    type="text"
                    placeholder="Ex: Próximo ao Teatro do Parque"
                    value={customer.reference}
                    onChange={(e) => setCustomer({ ...customer, reference: e.target.value })}
                    className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 4. Payment Method */}
            <div className="space-y-3 bg-[#FFFDF9] dark:bg-zinc-900 p-4 rounded-[16px] border border-[#E5DAC7] dark:border-zinc-800">
              <span className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-wider block">
                {customer.orderType === 'delivery' ? '4. Forma de Pagamento' : '3. Forma de Pagamento'}
              </span>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'pix' })}
                  className={`min-h-[60px] p-2.5 rounded-[10px] text-xs font-bold uppercase flex flex-col items-center justify-center gap-1 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                    customer.paymentMethod === 'pix'
                      ? 'bg-[#C8102E] border-[#C8102E] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-zinc-950'
                      : 'bg-[#FAF5EB] border-[#E5DAC7] text-zinc-800 hover:border-[#C8102E] dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>Pix</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'card' })}
                  className={`min-h-[60px] p-2.5 rounded-[10px] text-xs font-bold uppercase flex flex-col items-center justify-center gap-1 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                    customer.paymentMethod === 'card'
                      ? 'bg-[#C8102E] border-[#C8102E] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-zinc-950'
                      : 'bg-[#FAF5EB] border-[#E5DAC7] text-zinc-800 hover:border-[#C8102E] dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'cash' })}
                  className={`min-h-[60px] p-2.5 rounded-[10px] text-xs font-bold uppercase flex flex-col items-center justify-center gap-1 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                    customer.paymentMethod === 'cash'
                      ? 'bg-[#C8102E] border-[#C8102E] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-zinc-950'
                      : 'bg-[#FAF5EB] border-[#E5DAC7] text-zinc-800 hover:border-[#C8102E] dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Dinheiro</span>
                </button>
              </div>

              {customer.paymentMethod === 'cash' && (
                <div>
                  <label htmlFor="checkout-change" className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold block mb-1">
                    Troco para quanto? (Opcional)
                  </label>
                  <input
                    id="checkout-change"
                    type="text"
                    placeholder="Ex: R$ 50,00"
                    value={customer.cashChangeFor}
                    onChange={(e) => setCustomer({ ...customer, cashChangeFor: e.target.value })}
                    className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* General Notes */}
            <div className="space-y-1.5 bg-[#FFFDF9] dark:bg-zinc-900 p-4 rounded-[16px] border border-[#E5DAC7] dark:border-zinc-800">
              <label
                htmlFor="checkout-notes"
                className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Observações Gerais</span>
              </label>
              <textarea
                id="checkout-notes"
                rows={2}
                placeholder="Ex: Tocar a campainha, entregar na portaria..."
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                className="w-full bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] p-3 text-sm text-zinc-950 dark:text-white placeholder-zinc-500 focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS CONFIRMATION */}
        {step === 'success' && (
          <div className="flex-1 overflow-y-auto p-6 text-center space-y-5 my-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 border border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/60 rounded-[16px] flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-brand text-3xl text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                Pedido Redirecionado
              </h3>
              <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
                O resumo do seu pedido foi preparado para o WhatsApp da{' '}
                <strong className="text-zinc-950 dark:text-white">{config.name}</strong> ({config.displayPhone}).
              </p>
            </div>

            <div className="bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-4 rounded-[16px] text-left text-xs space-y-2 text-zinc-700 dark:text-zinc-300">
              <div className="text-[#B91C1C] dark:text-amber-400 font-bold text-sm border-b border-[#E5DAC7] dark:border-zinc-800 pb-2">
                Resumo da solicitação
              </div>
              <p>
                <strong className="text-zinc-950 dark:text-white">Cliente:</strong> {customer.name}
              </p>
              <p>
                <strong className="text-zinc-950 dark:text-white">Contato:</strong> {customer.phone}
              </p>
              <p>
                <strong className="text-zinc-950 dark:text-white">Forma:</strong>{' '}
                {customer.orderType === 'delivery' ? 'Entrega' : 'Retirada no balcão'}
              </p>
              <p>
                <strong className="text-zinc-950 dark:text-white">Total:</strong>{' '}
                <span className="text-[#B91C1C] dark:text-amber-400 font-bold tabular-nums text-sm">
                  R$ {grandTotal.toFixed(2).replace('.', ',')}
                </span>
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={lastWhatsappUrl || buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-extrabold text-sm uppercase tracking-wider rounded-[10px] flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              >
                <Send className="w-4 h-4" />
                <span>Abrir WhatsApp Novamente</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  setStep('cart');
                  onClose();
                }}
                className="w-full min-h-[44px] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-zinc-900 border border-[#D4C7B2] dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-800 font-bold text-xs uppercase tracking-wider rounded-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              >
                Concluir e limpar carrinho
              </button>
            </div>
          </div>
        )}

        {/* Footer Bar */}
        {step !== 'success' && cart.length > 0 && (
          <div className="p-4 sm:p-5 bg-[#FFFDF9] dark:bg-zinc-950 border-t border-[#E5DAC7] dark:border-zinc-800 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Subtotal ({cart.length} {cart.length === 1 ? 'item' : 'itens'})</span>
                <span className="tabular-nums">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              {step === 'checkout' && customer.orderType === 'delivery' && (
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Taxa de entrega</span>
                  <span className="text-zinc-900 dark:text-zinc-200 tabular-nums">
                    + R$ {deliveryFee.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2 border-t border-[#E5DAC7] dark:border-zinc-800">
                <span className="font-brand text-2xl text-[#B91C1C] dark:text-amber-400">Total</span>
                <span className="font-numeric font-extrabold text-xl text-[#B91C1C] dark:text-amber-400">
                  R$ {grandTotal.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[48px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 px-5 rounded-[10px] font-extrabold text-sm uppercase tracking-wider flex items-center justify-between transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              >
                <span>Avançar para pedido</span>
                <Send className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[48px] bg-[#FAF5EB] hover:bg-[#F3ECE0] text-zinc-900 border border-[#D4C7B2] dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700 px-4 rounded-[10px] font-bold text-xs uppercase flex items-center gap-1.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendWhatsAppOrder}
                  className="flex-1 min-h-[48px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 px-4 rounded-[10px] font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Enviar pedido no WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
