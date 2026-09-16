import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";
import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title="Terms and Conditions"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]}
      />
      <TermsSection />
      
      {/* Bottom CTA Section specific to Terms Page */}
      <section className="w-full bg-[#f4f9ff] py-16 px-6 md:px-12 lg:px-16 xl:px-20 overflow-hidden relative border-t border-[#e2f0ff]">
        {/* Soft circle decorations */}
        <div className="absolute -left-24 -bottom-24 w-64 h-64 border-[40px] border-[#e2f0ff] rounded-full opacity-50" />
        <div className="absolute -right-24 -bottom-24 w-64 h-64 border-[40px] border-[#e2f0ff] rounded-full opacity-50" />

        <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="max-w-[500px] text-center md:text-left">
            <span className="text-[#0066ff] font-bold text-[11px] tracking-widest uppercase mb-3 block">
              HAVE QUESTIONS?
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-[#0a192f] mb-4">
              We're Here to Help
            </h3>
            <p className="text-[15px] text-slate-600 font-medium leading-relaxed">
              If you need any clarification regarding our terms and conditions, feel free to reach out to our team.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-3 shrink-0">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#0055ff] hover:bg-[#004ce6] text-white rounded-full font-bold text-[15px] transition-colors shadow-lg shadow-[#0055ff]/20"
            >
              Contact Us <span className="ml-2 text-[18px]">→</span>
            </Link>
            <span className="text-[12px] text-slate-500 font-medium">
              We typically respond within 24 hours.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
