import { useMemo, useState } from 'react';

export default function DashboardPorsche() {
  const [selectedModel, setSelectedModel] = useState('Todos');
  const [selectedYear, setSelectedYear] = useState('Todos');
  const [selectedCity, setSelectedCity] = useState('Todos');
  const [selectedPayment, setSelectedPayment] = useState('Todos');

  const salesData = [
    {
      saleId: 1001,
      model: '911 Carrera',
      year: 2024,
      city: 'Rio de Janeiro',
      state: 'RJ',
      payment: 'PIX',
      delivery: 'Delivered',
      mileage: 1200,
      price: 980000,
      quantity: 18,
    },
    {
      saleId: 1002,
      model: 'Cayenne Turbo',
      year: 2023,
      city: 'São Paulo',
      state: 'SP',
      payment: 'Financiamento',
      delivery: 'Delivered',
      mileage: 5400,
      price: 890000,
      quantity: 22,
    },
  ];

  const models = ['Todos', ...new Set(salesData.map((item) => item.model))];

  const years = [
    'Todos',
    ...new Set(salesData.map((item) => String(item.year))),
  ];

  const cities = ['Todos', ...new Set(salesData.map((item) => item.city))];

  const payments = [
    'Todos',
    ...new Set(salesData.map((item) => item.payment)),
  ];

  const filteredData = useMemo(() => {
    return salesData.filter((item) => {
      const modelMatch =
        selectedModel === 'Todos' || item.model === selectedModel;

      const yearMatch =
        selectedYear === 'Todos' ||
        String(item.year) === selectedYear;

      const cityMatch =
        selectedCity === 'Todos' || item.city === selectedCity;

      const paymentMatch =
        selectedPayment === 'Todos' ||
        item.payment === selectedPayment;

      return modelMatch && yearMatch && cityMatch && paymentMatch;
    });
  }, [selectedModel, selectedYear, selectedCity, selectedPayment]);

  const totalSales = filteredData.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">
        Porsche Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <select
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          className="bg-zinc-900 p-4 rounded-xl"
        >
          {models.map((model) => (
            <option key={model}>{model}</option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="bg-zinc-900 p-4 rounded-xl"
        >
          {years.map((year) => (
            <option key={year}>{year}</option>
          ))}
        </select>

        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="bg-zinc-900 p-4 rounded-xl"
        >
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>

        <select
          value={selectedPayment}
          onChange={(e) => setSelectedPayment(e.target.value)}
          className="bg-zinc-900 p-4 rounded-xl"
        >
          {payments.map((payment) => (
            <option key={payment}>{payment}</option>
          ))}
        </select>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-6 mb-10">
        <h2 className="text-gray-400 uppercase text-sm">
          Total de vendas
        </h2>

        <p className="text-5xl font-bold mt-2">
          {totalSales}
        </p>
      </div>

      <table className="w-full bg-zinc-900 rounded-2xl overflow-hidden">
        <thead>
          <tr className="text-left border-b border-zinc-700">
            <th className="p-4">Modelo</th>
            <th className="p-4">Ano</th>
            <th className="p-4">Cidade</th>
            <th className="p-4">Pagamento</th>
            <th className="p-4">Quantidade</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item.saleId} className="border-b border-zinc-800">
              <td className="p-4">{item.model}</td>
              <td className="p-4">{item.year}</td>
              <td className="p-4">{item.city}</td>
              <td className="p-4">{item.payment}</td>
              <td className="p-4">{item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
