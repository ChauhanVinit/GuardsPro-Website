"use client";
import Image from "next/image";

const Content = ({ items }) => {
    return (
      <div className="flex flex-col">
        {items.map((item, itemIndex) => {
          const { id, integrationSection } = item;

            return (
              <section key={id} id={id} className="scroll-mt-0">
                {itemIndex !== 0 && (
                  <h2 className={`text-3xl font-semibold mb-6 ${itemIndex !== 1 ? "mt-12" : ""}`}>
                    {integrationSection.title} Integration
                  </h2>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {integrationSection.sections?.map((section, index) => (
                    <div key={index} className="bg-[#FFFFFF] rounded-[24px] p-6 shadow-[0px_6px_30px_0px_#00000012] hover:shadow-md transition gap-2">
                      <div>
                        <Image src={section.logo} alt={section.name} className="object-contain"/>
                      </div>
                      <h3 className="text-[20px] leading-[28px] md:text-[24px] md:leading-[32px] tracking-[-0.5px] text-[#1A1A1A] font-semibold">
                        {section.name}
                      </h3>
                      <p className="text-[14px] leading-[20px] tracking-[0px] text-[#666666] font-semibold mb-2">
                        {section.info}
                      </p>
                      <p className="text-[14px] leading-[20px] tracking-[0px] text-[#344054] leading-relaxed">
                        {section.paragraph}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
      </div>
    );
};

export default Content;
