import businessConfig from "@/config/business";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary text-center">
        {businessConfig.name}
      </h1>
      <p className="mt-4 text-xl text-gray-600 text-center max-w-xl">
        {businessConfig.tagline}
      </p>
      <div className="mt-8 flex gap-4 flex-wrap justify-center">
        <a
          href={`tel:${businessConfig.phone.replace(/[^+\d]/g, "")}`}
          className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Call {businessConfig.phone}
        </a>
        <a
          href="/contact"
          className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Request a Quote
        </a>
      </div>
      <p className="mt-12 text-sm text-gray-400">
        {businessConfig.address.street}, {businessConfig.address.city},{" "}
        {businessConfig.address.state} {businessConfig.address.zip}
      </p>
    </main>
  );
}
