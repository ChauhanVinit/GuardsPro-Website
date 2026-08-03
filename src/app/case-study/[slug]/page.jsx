import Hero from "./Hero";
import FreeTrial from "@/app/components/HomeComponents/FreeTrial";
import dataMap from "../data/map";
import CaseStudyClient from "./CaseStudyClient";

export async function generateStaticParams() {
  return Object.keys(dataMap).map((slug) => ({
    slug,
  }));
}

const CaseStudyPage = ({ params }) => {
  const slug = params?.slug?.toLowerCase();
  const pageData = dataMap?.[slug];

  if (!pageData) {
    return (
      <div className="p-20 text-center text-red-500 text-xl">
        Page Not Found: {slug}
      </div>
    );
  }

  const sections = Array.isArray(pageData?.sections)
    ? pageData.sections
    : [];

  return (
    <>
      <Hero hero={pageData.hero} />
      <div className="w-full bg-[#F5FAFF] py-8 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <CaseStudyClient sections={sections} sidebarCard={pageData?.hero?.sidebarCard}/>
        </div>
      </div>
      <FreeTrial />
    </>
  );
};

export default CaseStudyPage;
