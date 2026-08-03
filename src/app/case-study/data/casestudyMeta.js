export async function generateMetadata({ params }) {
  const dataMap = (await import("../../data/map")).default;

  const slug = params.slug.toLowerCase();
  const pageData = dataMap[slug];

  if (!pageData) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: pageData.caseStudyMeta?.hero?.title || "Case Study",
    description: pageData.caseStudyMeta?.hero?.title || "Case Study Details",
  };
}