'use client';

export type ProductType = {
  name: string;
  image: string;
  model: string;
  treadwear: number;
  traction: string;
  temperature: string;
  pattern: string;
  loadIndex: string;
  speedRating: string;
  noise: number;
  rollingResistance: string;
  wetGrip: string;
  cars: string[];
};

function Info({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-base font-semibold text-gray-900">{value}</p>
    </div>
  );
}

interface ProductCardProps {
  product: ProductType;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      data-testid="product"
      className="flex flex-col md:flex-row bg-white rounded-2xl border shadow-md p-8 gap-8"
    >
      <div className="flex flex-col items-center justify-center md:w-32">
        <img
          src={product.image}
          alt={product.name}
          className="w-36 h-36 object-contain"
        />
        <span className="mt-2 text-base font-semibold text-gray-900">
          {product.model}
        </span>
      </div>

      <div className="hidden md:block w-1 bg-gray-950" />

      <div className="flex-1">
        <h2 className="text-xl md:text-2xl font-bold uppercase text-gray-900 mb-8">
          {product.name}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4">
          <Info label="Durabilidade" value={product.treadwear} />
          <Info label="Tração" value={product.traction} />
          <Info label="Temperatura" value={product.temperature} />
          <Info label="Índice de velocidade" value={product.speedRating} />
          <Info label="Capacidade de carga" value={product.loadIndex} />
          <Info label="Desenho" value={product.pattern} />
        </div>
      </div>
    </div>
  );
}
