"use client";

import { motion } from "framer-motion";
import { FileText, Download, Shield, ExternalLink, CheckCircle } from "lucide-react";
import { PROJECT, DISCLAIMER_RERA } from "@/lib/project-data";

interface DocumentCard {
  title: string;
  description: string;
  type: string;
  path: string;
  badge?: string;
  badgeColor?: string;
  note?: string;
}

const DOCUMENTS: DocumentCard[] = [
  {
    title: "TG RERA Registration Certificate",
    description: `Registration Certificate No. ${PROJECT.rera.number} officially granted by the Telangana Real Estate Regulatory Authority.`,
    type: "Statutory Certificate",
    path: "/documents/Sanctuary-RERA-Certificate-P01100010026.pdf",
    badge: "RERA REGISTERED",
    badgeColor: "bg-[#161618] text-white",
  },
  {
    title: "HMDA Draft Layout Letter",
    description: "Official Letter reference: 010327/LO/HMDA/2691/SKP/2024, dated 3 July 2025 issued by HMDA for Julkal Village.",
    type: "Layout Sanction Document",
    path: "/documents/BPO1_010327_LO_HMDA_2691_SKP_2024.pdf",
    badge: "DRAFT LAYOUT",
    badgeColor: "bg-[#CD1E27] text-white",
    note: "Titled as Draft Layout Letter. Final layout sanction is subject to HMDA verification.",
  },
  {
    title: "Clubhouse Architectural Drawings (R1)",
    description: "Architectural floor plans detailing proposed reception, banquet hall, indoor games, gym, and guest suites.",
    type: "Architectural Plan",
    path: "/documents/Julkal_Clubhouse_Plans_R1_24.10.2025.pdf",
    badge: "PROPOSED SCOPE",
    badgeColor: "bg-[#E6E1DF] text-[#161618]",
    note: "Revision 1 dated 24.10.2025. Final construction scope subject to developer approvals.",
  },
  {
    title: "Official Project E-Brochure",
    description: "Comprehensive marketing brochure outlining location highlights, connectivity, amenities, and development vision.",
    type: "Comprehensive Brochure",
    path: "/documents/Nexhouz-Sanctuary-Brochure.pdf",
    badge: "OFFICIAL",
    badgeColor: "bg-[#161618] text-white",
  },
  {
    title: "Plot Layout Availability Schedule",
    description: "Reference inventory schedule depicting plot sectors, dimensions, and zoning for reference.",
    type: "Inventory Reference",
    path: "/documents/Sanctuary_Julkal_Available_List_NEXHOUZ_CLEAN.pdf",
    badge: "DATED INVENTORY",
    badgeColor: "bg-[#F3F0EF] text-[#1F1F23]",
    note: "Dated document for layout reference. Contact sales team for current live availability.",
  },
];

export default function Documents() {
  return (
    <section id="documents" className="py-24 md:py-32 bg-[#F3F0EF]">
      <div className="container-sanctuary">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 block">REGULATORY TRANSPARENCY</span>
          <div className="w-12 h-0.5 bg-[#CD1E27] mx-auto mb-6" />
          <h2 className="section-title max-w-2xl mx-auto">
            Official Project <span className="italic text-[#CD1E27]">Documentation</span>
          </h2>
          <p className="section-body max-w-2xl mx-auto mt-4">
            NEXHOUZ Sanctuary upholds the highest standards of transparency. Inspect and download the official government clearances, RERA certifications, and project drawings below.
          </p>
        </motion.div>

        {/* Official RERA Feature Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#161618] rounded-[2.5rem] p-8 md:p-12 mb-12 shadow-2xl border-4 border-white flex flex-col lg:flex-row items-center justify-between gap-8 text-[#FAFAFA]"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#CD1E27] flex items-center justify-center text-[#CD1E27] flex-shrink-0">
              <Shield size={36} />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#E03A42] text-xs font-manrope font-semibold uppercase tracking-wider mb-2">
                <CheckCircle size={13} />
                TG RERA Registered Project
              </div>
              <h3 className="font-cormorant text-3xl md:text-4xl text-[#FAFAFA] font-light">
                Registration No:{" "}
                <span className="text-[#E03A42] font-semibold">{PROJECT.rera.number}</span>
              </h3>
              <p className="font-manrope text-[#F3F0EF]/85 text-xs md:text-sm max-w-2xl mt-2 leading-relaxed font-light">
                Registered under the Telangana Real Estate (Regulation and Development) Act. Public details, promoter disclosures, and project clearances are verifiable directly on the official state portal.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <a
              href="/documents/Sanctuary-RERA-Certificate-P01100010026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-center justify-center text-xs py-3.5 px-6"
            >
              <Download size={14} />
              DOWNLOAD CERTIFICATE
            </a>
            <a
              href={PROJECT.rera.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white text-center justify-center text-xs py-3.5 px-6"
            >
              <ExternalLink size={14} />
              VERIFY ON TG RERA
            </a>
          </div>
        </motion.div>

        {/* Document Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCUMENTS.map((doc, i) => (
            <motion.div
              key={doc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-white rounded-3xl p-7 border border-[#D6CECE]/60 hover:border-[#CD1E27] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#F3F0EF] flex items-center justify-center text-[#CD1E27]">
                    <FileText size={22} />
                  </div>
                  {doc.badge && (
                    <span className={`font-manrope text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full ${doc.badgeColor}`}>
                      {doc.badge}
                    </span>
                  )}
                </div>
                <span className="font-manrope text-[11px] tracking-widest uppercase text-[#CD1E27] font-bold block mb-1">
                  {doc.type}
                </span>
                <h4 className="font-cormorant text-2xl text-[#161618] font-semibold mb-2.5 leading-snug">
                  {doc.title}
                </h4>
                <p className="font-manrope text-[#555358] text-xs leading-relaxed mb-4">
                  {doc.description}
                </p>
                {doc.note && (
                  <p className="font-manrope text-[11px] text-[#555358] bg-[#F3F0EF] p-3 rounded-xl border-l-2 border-[#CD1E27] mb-4 leading-relaxed">
                    <strong>Note:</strong> {doc.note}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#F3F0EF]">
                <a
                  href={doc.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-manrope text-xs font-semibold tracking-wider text-[#161618] hover:text-[#CD1E27] transition-colors uppercase"
                >
                  <Download size={14} />
                  Download Document (PDF)
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legal Disclaimer Box */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-white rounded-2xl p-6 border-l-4 border-[#CD1E27] shadow-xs"
        >
          <p className="font-manrope text-xs md:text-sm text-[#555358] leading-relaxed">
            <strong className="text-[#161618] font-semibold">Regulatory Accuracy Note:</strong>{" "}
            {DISCLAIMER_RERA} All prospective buyers are encouraged to review registered documents and consult the sales team for current approval milestones before final registration.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
