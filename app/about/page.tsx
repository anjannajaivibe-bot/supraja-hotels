import type { Metadata } from "next";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";

const siteUrl = "https://www.suprajahotels.com";

export const metadata: Metadata = {
  title: "About Supraja Hotels | Hotels in Hyderabad",
  description:
    "Learn about Supraja Hotels, with three Hyderabad properties in Madhapur near HITEC City and Chandanagar near Lingampally, BHEL and Miyapur.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Supraja Hotels | Hyderabad",
    description:
      "Discover Supraja Hotels and our three properties in Madhapur and Chandanagar, Hyderabad.",
    url: "/about",
    siteName: "Supraja Hotels",
    images: [{ url: "/images/social/supraja-hotels-og.jpg", width: 1200, height: 630, alt: "About Supraja Hotels in Hyderabad" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Supraja Hotels | Hyderabad",
    description: "Three Hyderabad hotels across Madhapur and Chandanagar.",
    images: ["/images/social/supraja-hotels-og.jpg"],
  },
};

const promises = [
  {
    title: "Clean & Comfortable Rooms",
    description: "Well-maintained accommodation for business trips, family visits and short stays in Hyderabad.",
  },
  {
    title: "Locations That Save Travel Time",
    description: "Choose Madhapur near HITEC City or Chandanagar near Lingampally, BHEL and Miyapur.",
  },
  {
    title: "Direct Call & WhatsApp Booking",
    description: "Speak with the hotel team directly to check rooms, current rates and booking details.",
  },
  {
    title: "Parking Available",
    description: "Parking is available at all three Supraja Hotels for guests travelling with their own vehicle.",
  },
];

const hotelCards = [
  {
    name: "Hotel Supraja Cyber View",
    location: "Madhapur, HITEC City",
    description:
      "A hotel in Madhapur opposite Shilpakala Vedika, positioned for HITEC City, Shilparamam, Mindspace, Kondapur and Gachibowli visits.",
    href: "/hotels/supraja-cyber-view",
  },
  {
    name: "Hotel Supraja Residency",
    location: "Gangaram, Chandanagar",
    description:
      "A comfortable Chandanagar hotel for guests visiting Lingampally Railway Station, BHEL, Serilingampally, Nallagandla and Miyapur.",
    href: "/hotels/supraja-residency",
  },
  {
    name: "Hotel Supraja Lodge",
    location: "Chandanagar",
    description:
      "A budget-friendly Chandanagar hotel for short stays, work trips and family visits near Lingampally, BHEL and Miyapur.",
    href: "/hotels/supraja-lodge",
  },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteUrl}/about#webpage`,
    url: `${siteUrl}/about`,
    name: "About Supraja Hotels",
    description: "About Supraja Hotels and its three Hyderabad properties in Madhapur and Chandanagar.",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <main className="bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <section className="bg-[#f8f5ef] text-[#10263c]">
        
        <div className="container-custom relative grid gap-10 py-10 lg:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex text-xs font-semibold uppercase tracking-[0.22em] text-[#85652f]">About Supraja Hotels</p>
            <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-tight md:text-6xl font-serif text-balance">Three Hyderabad Hotels, Chosen Around Where Guests Need to Be</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">
              Supraja Hotels offers accommodation in two important Hyderabad locations: Madhapur near HITEC City and Chandanagar near Lingampally, BHEL and Miyapur. Our focus is simple: clean rooms, useful amenities, clear property information and direct communication with the hotel team.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/hotels" className="rounded-full bg-blue-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">Explore Our Hotels</Link>
              <Link href="/contact" className="rounded-full border border-[#10263c] px-7 py-3 text-sm font-semibold text-[#10263c] transition hover:bg-white hover:text-slate-950">Contact a Hotel</Link>
            </div>
          </div>
          <div className="relative h-[340px] overflow-hidden rounded-md border border-white/10 shadow-2xl lg:h-[480px]">
            <SmartImage src="/images/residency/room-2.webp" alt="Guest room at Hotel Supraja Residency in Chandanagar Hyderabad" fill isHero className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-10 lg:py-16">
        <div className="container-custom grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-semibold uppercase tracking-[0.22em] text-amber-600">Where We Are</p>
            <h2 className="mt-3 text-3xl font-medium text-slate-950 md:text-5xl font-serif text-balance">Hotels in Madhapur and Chandanagar, Hyderabad</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">
              Hotel Supraja Cyber View serves guests staying around Madhapur and HITEC City. Hotel Supraja Residency and Hotel Supraja Lodge serve Chandanagar and nearby western Hyderabad areas such as Lingampally, BHEL, Serilingampally, Nallagandla and Miyapur.
            </p>
            <p className="mt-5 leading-8 text-slate-600">
              Each property has its own phone and WhatsApp contact, so guests can speak directly with the hotel about rooms, current rates, directions and stay requirements before confirming.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-10 lg:py-16">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.22em] text-amber-600">Why Supraja Hotels</p>
            <h2 className="mt-3 text-3xl font-medium text-slate-950 md:text-5xl font-serif text-balance">Comfortable Stays Without Unnecessary Complication</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              We focus on the details guests use most: a comfortable room, a suitable location, everyday amenities and a direct way to contact the hotel.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {promises.map((item) => (
              <div key={item.title} className="rounded-md border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-10 lg:py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="font-semibold uppercase tracking-[0.22em] text-amber-600">Our Hotels</p>
            <h2 className="mt-3 text-3xl font-medium text-slate-950 md:text-5xl font-serif text-balance">Choose the Hotel Closest to Your Destination</h2>
            <p className="mt-5 leading-8 text-slate-600">Compare all three properties by location and stay style, then open the individual hotel page for rooms, amenities, nearby landmarks and direct contact details.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {hotelCards.map((hotel) => (
              <Link key={hotel.href} href={hotel.href} className="group rounded-md border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#85652f]">{hotel.location}</p>
                <h3 className="mt-3 text-xl font-bold text-slate-950">{hotel.name}</h3>
                <p className="mt-4 leading-7 text-slate-600">{hotel.description}</p>
                <p className="mt-6 text-sm font-semibold text-blue-700 group-hover:underline">View Hotel Details</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#10263c] px-4 py-16 text-white lg:py-20">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-medium md:text-4xl font-serif text-balance">Planning a Stay in Hyderabad?</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">Choose the property nearest to your destination and call or WhatsApp the hotel to check rooms and current rates.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/hotels" className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-100">View All Hotels</Link>
            <Link href="/contact" className="rounded-full bg-green-800 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-900">Contact Hotels</Link>
            <Link href="/gallery" className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10">View Photos</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
