import {
  Bell,
  Car,
  Sparkles,
  Users,
  Wifi,
  Wind,
} from "lucide-react";
import { amenities } from "@/data/amenities";

const amenityIcons = {
  "Free WiFi": Wifi,
  "Air Conditioning": Wind,
  "24x7 Reception": Bell,
  "Daily Housekeeping": Sparkles,
  Parking: Car,
  "Family Rooms": Users,
};

export default function AmenitiesSection() {
  return (
    <section className="bg-white py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-7 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.28em] text-amber-700">
            Hotel Amenities
          </span>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#10263c] md:text-4xl">
            Everything You Need for a Comfortable Stay
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Essential comforts for business trips, family visits and short stays across Supraja Hotels.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 border-y border-[#ded6c8] py-6 sm:grid-cols-3 lg:grid-cols-6">
          {amenities.map((item) => {
            const Icon = amenityIcons[item.title as keyof typeof amenityIcons] || Bell;

            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-11 w-11 items-center justify-center text-[#85652f]">
                  <Icon size={28} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-sm font-medium text-[#10263c]">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
