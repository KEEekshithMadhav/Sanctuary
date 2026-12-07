"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, Sparkles, Info } from "lucide-react";

interface ClubhouseAmenity {
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

const CLUBHOUSE_FACILITIES: ClubhouseAmenity[] = [
  {
    name: "Reception & Lobby",
    category: "Arrival & Concierge",
    description:
      "A grand double-height entrance lobby featuring modern wood accents, designer lighting, and comfortable waiting lounges for residents and visitors.",
    image: "/images/amenities/reception-lobby.jpg",
    alt: "NEXHOUZ Sanctuary proposed clubhouse reception and waiting lounge",
  },
  {
    name: "Cafeteria",
    category: "Dining & Social",
    description:
      "Planned indoor and open-air café space with preparation kitchen, suited for casual conversations, refreshments, and community socializing.",
    image: "/images/imgi_102_009.jpg",
    alt: "NEXHOUZ Sanctuary planned cafeteria and clubhouse promenade",
  },
  {
    name: "Banquet Hall",
    category: "Events & Celebrations",
    description:
      "Expansive banquet hall with pre-function lobby and green rooms, designed to host festive occasions, family celebrations, and community events.",
    image: "/images/amenities/grand-banquet-hall.jpg",
    alt: "NEXHOUZ Sanctuary proposed grand banquet hall with crystal chandelier and formal dining",
  },
  {
    name: "Swimming Pool",
    category: "Aquatic Recreation",
    description:
      "Resort-style outdoor swimming pool accompanied by an expansive sun deck, submerged lounger platforms, and landscaped privacy borders.",
    image: "/images/imgi_117_012.jpg",
    alt: "NEXHOUZ Sanctuary outdoor swimming pool and sun deck render",
  },
  {
    name: "Indoor Games",
    category: "Recreation & Sports",
    description:
      "A dedicated indoor games arena equipped with championship billiards/pool tables, table tennis, foosball, and spectator seating.",
    image: "/images/amenities/indoor-games-room.jpg",
    alt: "NEXHOUZ Sanctuary indoor recreation hall with pool table and table tennis",
  },
  {
    name: "Yoga & Meditation",
    category: "Mindfulness & Wellness",
    description:
      "A tranquil, sunlit wellness studio designed for yoga, meditation, breathwork, and quiet contemplation surrounded by serene nature.",
    image: "/images/amenities/yoga-meditation.jpg",
    alt: "NEXHOUZ Sanctuary proposed yoga and meditation studio",
  },
  {
    name: "Gymnasium",
    category: "Health & Fitness",
    description:
      "Comprehensive fitness centre featuring cardiovascular machines, strength training stations, free weights, and floor-to-ceiling glass views.",
    image: "/images/amenities/fitness-centre-gym.jpg",
    alt: "NEXHOUZ Sanctuary panoramic gym and fitness centre with modern workout equipment",
  },
  {
    name: "Guest Rooms",
    category: "Hospitality & Stay",
    description:
      "Comfortably appointed guest accommodation rooms within the clubhouse for visiting friends and family members.",
    image: "/images/imgi_137_016.jpg",
    alt: "NEXHOUZ Sanctuary proposed clubhouse guest accommodation perspective",
  },
  {
    name: "Outdoor Seating",
    category: "Open Air & Leisure",
    description:
      "Landscaped open-air plaza with shaded sit-out benches, amphitheater seating steps, and tree-lined promenades surrounding the clubhouse.",
    image: "/images/imgi_122_013.jpg",
    alt: "NEXHOUZ Sanctuary central landscaped plaza and outdoor seating steps",
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 md:py-32 bg-[#F8F7F1]">
      <div className="container-sanctuary">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 block">LIFESTYLE & RECREATION</span>
          <div className="w-12 h-0.5 bg-[#B28A42] mx-auto mb-6" />
          <h2 className="section-title max-w-3xl mx-auto">
            CLUBHOUSE <span className="italic text-[#B28A42]">AMENITIES</span>
          </h2>
          <p className="section-body max-w-3xl mx-auto mt-4">
            The proposed NEXHOUZ Sanctuary Clubhouse is designed as a multi-faceted community hub for wellness, leisure, dining, and social gatherings as detailed in the project architectural drawings.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-white border border-[#A8B19A]/40 text-[#123D2C] text-xs font-manrope font-semibold shadow-xs">
            <Sparkles size={13} className="text-[#B28A42]" />
            <span>Architectural Reference: Julkal Clubhouse Plans R1 (dated 24.10.2025)</span>
          </div>
        </motion.div>

        {/* 9 Clean Amenity Cards Grid (Organized strictly by amenity name without floor labels) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLUBHOUSE_FACILITIES.map((facility, i) => (
            <motion.div
              key={facility.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#A8B19A]/30 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Image */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={facility.image}
                    alt={facility.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1 rounded-full text-[11px] font-manrope font-semibold text-[#123D2C] uppercase shadow-xs">
                    {facility.category}
                  </div>
                  {/* Architectural Render Tag */}
                  <div className="absolute bottom-4 right-4 bg-[#123D2C]/90 backdrop-blur-xs text-[#F8F7F1] px-3 py-1 rounded-full text-[10px] font-manrope uppercase tracking-wider">
                    Architectural Visualization
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="font-cormorant text-2xl sm:text-3xl text-[#123D2C] font-semibold mb-2.5">
                    {facility.name}
                  </h3>
                  <p className="font-manrope text-xs sm:text-sm text-[#4A514B] leading-relaxed font-light">
                    {facility.description}
                  </p>
                </div>
              </div>

              {/* Bottom Subtle Note */}
              <div className="px-6 pb-6 pt-2 border-t border-[#EFEEE5]/80 flex items-center justify-between text-[#A8B19A] text-[11px] font-manrope">
                <span>Proposed Facility</span>
                <span className="text-[#B28A42]">✦</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download & Regulatory Assurance Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 bg-white rounded-3xl p-6 sm:p-8 border border-[#A8B19A]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#EFEEE5] flex items-center justify-center text-[#123D2C] flex-shrink-0 mt-0.5">
              <Info size={20} className="text-[#B28A42]" />
            </div>
            <div>
              <h4 className="font-cormorant text-xl text-[#123D2C] font-semibold mb-1">
                Official Clubhouse Architectural Drawings Available
              </h4>
              <p className="font-manrope text-xs text-[#4A514B] leading-relaxed max-w-2xl font-light">
                Clubhouse facility representations are based on proposed architectural drawings (Julkal Clubhouse Plans R1). Visualizations illustrate planned facilities and do not represent completed construction.
              </p>
            </div>
          </div>

          <a
            href="/documents/Julkal_Clubhouse_Plans_R1_24.10.2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs py-3 px-6 whitespace-nowrap flex-shrink-0"
          >
            <Download size={14} />
            DOWNLOAD DRAWINGS (PDF)
          </a>
        </motion.div>
      </div>
    </section>
  );
}
