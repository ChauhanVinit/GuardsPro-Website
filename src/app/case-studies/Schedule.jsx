"use client";
import Image from "next/image"
import Link from "next/link"
import Button from "../utils/Button"
import { ArrowRight } from "../data/hugeicons"
import GuardExImage from "@/assets/images/Case-Studies/GuardEX-CaseStudy-Image.avif"
import GuardExLogo from "@/assets/images/GuardEX-CaseStudy-Logo.svg"
import MetropolitanImage from "@/assets/images/Case-Studies/Metropolitan-CaseStudy-Image.avif"
import MetropolitanLogo from "@/assets/images/Metropolitan-CaseStudy-Logo.svg"
import SteadfastImage from "@/assets/images/Case-Studies/Steadfast-CaseStudy-Image.avif"
import SteadfastLogo from "@/assets/images/Steadfast-CaseStudy-Logo.svg"
import RockyMountainImage from "@/assets/images/Case-Studies/RockyMountain-CaseStudy-Image.avif"
import RockyMountainLogo from "@/assets/images/RockyMountain-CaseStudy-Logo.svg"
import MozSecurityImage from "@/assets/images/Case-Studies/MozSecurity-CaseStudy-Image.avif"
import MozSecurityLogo from "@/assets/images/MozSecurity-CaseStudy-Logo.svg"
import SnowbirdImage from "@/assets/images/Case-Studies/Snowbird-CaseStudy-Image.avif"
import SnowbirdLogo from "@/assets/images/Snowbird-CaseStudy-Logo.svg"
import DirectProtectiveImage from "@/assets/images/Case-Studies/DirectProtective-CaseStudy-Image.avif"
import DirectProtectiveLogo from "@/assets/images/DirectProtective-CaseStudy-Logo.svg"

const stories = [
    {
        id: 1,
        slug: "guardex",
        company: "GuardEX Security",
        subDescription: "Learn how GuardEX Security brought structure and consistency to its security operations—explore the case study to see how GuardsPro played a key role.",
        image: GuardExImage,
        logo: GuardExLogo,
    },
    {
        id: 2,
        slug: "metropolitanprotection",
        company: "Metropolitan Police Protection",
        subDescription: "See how Metropolitan Police Protection strengthened oversight and improved efficiency with GuardsPro—explore the case study to see the full transformation.",
        image: MetropolitanImage,
        logo: MetropolitanLogo,
    },
    {
        id: 3,
        slug: "steadfast",
        company: "Steadfast Alliance Inc",
        subDescription: "Discover how Steadfast Alliance Inc  reduced administrative workload—explore the case study to see how GuardsPro made an impact.",
        image: SteadfastImage,
        logo: SteadfastLogo,
    },
    {
        id: 4,
        slug: "rockymountainsecurity",
        company: "Rocky Mountain Security",
        subDescription: "Take a closer look at how Rocky Mountain Security Service improved patrol integrity, streamlined reporting, and increased client confidence—read their complete success story.",
        image: RockyMountainImage,
        logo: RockyMountainLogo,
    },
    {
        id: 5,
        slug: "mozsecurity",
        company: "MozSecurity Scales",
        subDescription: "Find out how MozSecurity scaled nationwide operations with better visibility and coordination—explore the case study to see how GuardsPro made it possible.",
        image: MozSecurityImage,
        logo: MozSecurityLogo,
    },
    {
        id: 6,
        slug: "snowbirdsecurity",
        company: "Snowbird Security",
        subDescription: "See how Snowbird Security boosted campus safety with better patrol tracking, real-time updates, and easy scheduling—read the full case study to learn how GuardsPro helped.",
        image: SnowbirdImage,
        logo: SnowbirdLogo,
    },
    {
        id: 7,
        slug: "directprotective",
        company: "Direct Protective Services",
        subDescription: "Discover how Direct Protective Services improved reporting accuracy. See how they boosted teamwork between mobile and stationary units.",
        image: DirectProtectiveImage,
        logo: DirectProtectiveLogo,
    },
    
]

const Schedule = () => {
    return (
        <section className="w-full bg-feature flex flex-col justify-center items-center bg-[#F5FAFF] py-10 xl:py-16 2xl:py-20">
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto">
                <div className="flex flex-col items-center text-center gap-3 lg:gap-4">
                    <p className="text-[17px] font-semibold text-[#0057C2] mb-2">
                        <span className="relative inline-flex items-center px-4">
                            <span className="absolute left-0 top-1/2 -translate-y-[40%] w-2 h-2 rounded-full bg-[#1F95FF]"></span>
                            <span className="leading-[1]">Success Story</span>
                            <span className="absolute right-0 top-1/2 -translate-y-[40%] w-2 h-2 rounded-full bg-[#1F95FF]"></span>
                        </span>  
                    </p>

                    <h2 className="lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">
                        Hear From Security Guard Companies Like Yours
                    </h2>

                    <p className="text-[#333333] text-[18px] leading-[32px] tracking-[0] text-center">
                        Discover how employing GuardsPro set them apart from competitors and achieve perfection in the quality of their security services.
                    </p>
                </div>

                <div className="pt-8 lg:pt-10">
                    <div className="grid grid-cols-12 gap-6">
                        {stories.map((story, index) => (
                            <div key={story.id} className="contents">
                                <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-white rounded-2xl shadow p-4 flex flex-col h-full transition">
                                    <Image src={story.image} alt={story.company} className="rounded-2xl mb-4 w-full" />
                                    <div className="my-4">
                                        <Image src={story.logo} alt={story.company} />
                                    </div>
                                    <h3 className="text-[24px] leading-[32px] tracking-[-0.5px] font-semibold text-[#1A1A1A]">
                                        {story.company}
                                    </h3>
                                    <div className="my-3 h-px bg-[#B9CBF3]/60"></div>
                                    <p className="text-[18px] leading-[28px] tracking-[0] text-[#666666] pt-4">
                                        {story.subDescription}
                                    </p>
                                    <div className="mt-auto">
                                        <Link href={`/case-study/${story.slug}`} className="w-full">
                                            <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="mt-4 w-full flex items-center justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                                <span className="w-full text-left">
                                                    Read Success Story
                                                </span>
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Schedule;