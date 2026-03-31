import type { Metadata } from "next";
import Image from "next/image";
import businessConfig from "@/config/business";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import Card, { CardBody } from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${businessConfig.name} — ${businessConfig.mission}`,
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "About Us", url: "/about" },
            ])
          ),
        }}
      />
      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900">
                Our Story
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                {businessConfig.story}
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
              <Image
                src="/images/about.svg"
                alt={`The ${businessConfig.name} team`}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
            Our Mission
          </h2>
          <p className="mt-6 text-xl text-gray-600 leading-relaxed">
            {businessConfig.mission}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Values" subtitle="What guides everything we do." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {businessConfig.values.map((value, i) => (
              <Card key={i}>
                <CardBody>
                  <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">{value.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Meet the Team" subtitle="The people who keep your home comfortable." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {businessConfig.team.map((member) => (
              <Card key={member.name}>
                <div className="relative aspect-square bg-gray-100">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardBody>
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
