import React, { useState } from 'react';
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Link } from 'react-router-dom';

const Checkout: React.FC = () => {
  const [cardState, setCardState] = useState({
    number: '',
    name: '',
    expiry: '',
    cvc: '',
    focus: '',
  });

  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    document: '',
    phone: '',
  });

  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    streetNumber: '',
    complement: '',
    zipCode: '',
    neighborhood: '',
    city: '',
    state: '',
    country: '',
  });

  const handleCardInputChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target;
    setCardState((prev) => ({ ...prev, [name]: value }));
  };

  const handleCardInputFocus = (evt: React.FocusEvent<HTMLInputElement>) => {
    setCardState((prev) => ({ ...prev, focus: evt.target.name }));
  };

  const handleCustomerInfoChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleShippingAddressChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (evt: React.FormEvent) => {
    evt.preventDefault();
    console.log('Card State:', cardState);
    console.log('Customer Info:', customerInfo);
    console.log('Shipping Address:', shippingAddress);
    // Here you would integrate with the payment API
    alert('Checkout submitted! (API integration not yet implemented)');
  };

  return (
    <div className="container mx-auto p-4 max-w-md md:max-w-lg lg:max-w-xl">
      <img src="/puma-logo.png" alt="Puma Logo" className="h-12 w-auto mb-6" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Shipping Information */}
        <Card className="bg-white shadow-lg rounded-lg border-gray-200">
          <CardHeader className="bg-red-600 text-white rounded-t-lg p-4">
            <CardTitle className="text-xl">Informações de Envio</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <Label htmlFor="shippingStreet" className="text-gray-700">Rua</Label>
              <Input
                type="text"
                name="street"
                id="shippingStreet"
                placeholder="Rua"
                value={shippingAddress.street}
                onChange={handleShippingAddressChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shippingStreetNumber" className="text-gray-700">Número</Label>
                <Input
                  type="text"
                  name="streetNumber"
                  id="shippingStreetNumber"
                  placeholder="Número"
                  value={shippingAddress.streetNumber}
                  onChange={handleShippingAddressChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <Label htmlFor="shippingComplement" className="text-gray-700">Complemento</Label>
                <Input
                  type="text"
                  name="complement"
                  id="shippingComplement"
                  placeholder="Complemento (opcional)"
                  value={shippingAddress.complement}
                  onChange={handleShippingAddressChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="shippingZipCode" className="text-gray-700">CEP</Label>
              <Input
                type="text"
                name="zipCode"
                id="shippingZipCode"
                placeholder="CEP"
                value={shippingAddress.zipCode}
                onChange={handleShippingAddressChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <Label htmlFor="shippingNeighborhood" className="text-gray-700">Bairro</Label>
              <Input
                type="text"
                name="neighborhood"
                id="shippingNeighborhood"
                placeholder="Bairro"
                value={shippingAddress.neighborhood}
                onChange={handleShippingAddressChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shippingCity" className="text-gray-700">Cidade</Label>
                <Input
                  type="text"
                  name="city"
                  id="shippingCity"
                  placeholder="Cidade"
                  value={shippingAddress.city}
                  onChange={handleShippingAddressChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <Label htmlFor="shippingState" className="text-gray-700">Estado</Label>
                <Input
                  type="text"
                  name="state"
                  id="shippingState"
                  placeholder="Estado"
                  value={shippingAddress.state}
                  onChange={handleShippingAddressChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="shippingCountry" className="text-gray-700">País</Label>
              <Input
                type="text"
                name="country"
                id="shippingCountry"
                placeholder="País"
                value={shippingAddress.country}
                onChange={handleShippingAddressChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Customer Information */}
        <Card className="bg-white shadow-lg rounded-lg border-gray-200">
          <CardHeader className="bg-red-600 text-white rounded-t-lg p-4">
            <CardTitle className="text-xl">Informações Pessoais</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <Label htmlFor="customerName" className="text-gray-700">Nome Completo</Label>
              <Input
                type="text"
                name="name"
                id="customerName"
                placeholder="Nome Completo"
                value={customerInfo.name}
                onChange={handleCustomerInfoChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <Label htmlFor="customerEmail" className="text-gray-700">Email</Label>
              <Input
                type="email"
                name="email"
                id="customerEmail"
                placeholder="Email"
                value={customerInfo.email}
                onChange={handleCustomerInfoChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <Label htmlFor="customerDocument" className="text-gray-700">CPF/CNPJ</Label>
              <Input
                type="text"
                name="document"
                id="customerDocument"
                placeholder="CPF ou CNPJ"
                value={customerInfo.document}
                onChange={handleCustomerInfoChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <Label htmlFor="customerPhone" className="text-gray-700">Telefone</Label>
              <Input
                type="tel"
                name="phone"
                id="customerPhone"
                placeholder="Telefone"
                value={customerInfo.phone}
                onChange={handleCustomerInfoChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Details */}
        <Card className="bg-white shadow-lg rounded-lg border-gray-200">
          <CardHeader className="bg-red-600 text-white rounded-t-lg p-4">
            <CardTitle className="text-xl">Detalhes do Pagamento</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="mb-6">
              <Cards
                number={cardState.number}
                expiry={cardState.expiry}
                cvc={cardState.cvc}
                name={cardState.name}
                focused={cardState.focus as any}
              />
            </div>
            <div>
              <Label htmlFor="cardNumber" className="text-gray-700">Número do Cartão</Label>
              <Input
                type="tel"
                name="number"
                id="cardNumber"
                placeholder="Número do Cartão"
                value={cardState.number}
                onChange={handleCardInputChange}
                onFocus={handleCardInputFocus}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <Label htmlFor="cardName" className="text-gray-700">Nome no Cartão</Label>
              <Input
                type="text"
                name="name"
                id="cardName"
                placeholder="Nome Completo (como no cartão)"
                value={cardState.name}
                onChange={handleCardInputChange}
                onFocus={handleCardInputFocus}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cardExpiry" className="text-gray-700">Validade (MM/AA)</Label>
                <Input
                  type="tel"
                  name="expiry"
                  id="cardExpiry"
                  placeholder="MM/AA"
                  value={cardState.expiry}
                  onChange={handleCardInputChange}
                  onFocus={handleCardInputFocus}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <Label htmlFor="cardCvc" className="text-gray-700">CVC</Label>
                <Input
                  type="tel"
                  name="cvc"
                  id="cardCvc"
                  placeholder="CVC"
                  value={cardState.cvc}
                  onChange={handleCardInputChange}
                  onFocus={handleCardInputFocus}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-md text-lg transition duration-300">
          Finalizar Compra
        </Button>
      </form>

      <div className="text-center mt-6">
        <Link to="/cart" className="text-red-600 hover:underline">
          Voltar para o Carrinho
        </Link>
      </div>
    </div>
  );
};

export default Checkout;
