import storeConfig from "@/config/store";
import { getFeaturedProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";

export const metadata = {
  title: `${storeConfig.name} — ${storeConfig.tagline}`,
  description: storeConfig.seo.defaultDescription,
};

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-heading font-bold text-primary text-center">
        {storeConfig.name}
      </h1>
      <p className="mt-4 text-xl text-gray-600 text-center">
        {storeConfig.tagline}
      </p>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {featured.map((product) => (
          <div
            key={product.slug}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
          >
            <div className="text-sm text-secondary font-medium">{product.category}</div>
            <h2 className="mt-1 text-lg font-bold text-gray-900">{product.name}</h2>
            <p className="mt-2 text-sm text-gray-600">{product.shortDescription}</p>
            <p className="mt-3 text-lg font-bold text-primary">{formatPrice(product.price)}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 text-sm text-gray-400 text-center">
        {storeConfig.address.street}, {storeConfig.address.city},{" "}
        {storeConfig.address.state} {storeConfig.address.zip}
      </p>
    </div>
  );
}
