
import Image from "next/image"
import personA from "@/assets/images/Gary-Munoz-Profile.svg"
import personB from "@/assets/images/GeorgeJ-Profile.svg"
import personC from "@/assets/images/Edward-Tomlin-Profile.svg"
import personD from "@/assets/images/Robert-JohnsonNew-Profile.png"
import personE from "@/assets/images/Robert-CalhounNew-Profile.png"
import personF from "@/assets/images/Timothy-HuangNew-Profile.png"
import { QuoteIcon } from "../data/hugeicons";
const ClientReviews = () => {
    const guardsProFeatures = [
        {
            description: "GuardsPro’s easy to use design ensures smooth navigation, making it a valuable app for our team. With features like comprehensive scheduling,  custom reporting, geofencing, and  in-app check-in/out, GuardsPro caters seamlessly to our diverse needs.",
            personImg: personA,
            person: "Gary Munoz",
            role: "Metroline Security Services",
        },
        {
            description: "GuardsPro emerged as a single answer to all our security needs. I’m particularly enamored by the online reporting feature, granting all my employees the ability to log in from their mobile devices. GuardsPro stands as a testament to efficiency and convenience in one solution.",
            personImg: personB,
            person: "George J.",
            role: "Digital Ally Inc.",
        },
        {
            description: "GuardsPro seamlessly integrates into our security operations. The level of flexibility and effectiveness makes it an indispensable asset for our security teams. It not only meets but also exceeds our expectations in streamlining our daily security management processes.",
            personImg: personC,
            person: "Edward Tomlin",
            role: "Rangitikei Security",
        },
        {
            description: "GuardsPro has provided utmost convenience for both us and clients. It goes beyond its promise to streamline our operations. We’ve been using it since August 2017 and it has been the catalyst for excellence in our guards’ performances. We highly recommend it to everyone.",
            personImg: personD,
            person: "Robert Johnson",
            role: "GuardEX Security",
        },
        {
            description: "My experience with GuardsPro goes beyond mere improvement- it empowers my company to deliver superior services to clients, securing our long-term success in the business. Only had I known about it earlier, I would’ve signed up for GuardsPro long before.",
            personImg: personE,
            person: "Robert Calhoun",
            role: "MozSecurity Scales",
        },
        {
            description: "Having explored various security guard management systems, I found them a bit complex to be used by a layman like me. But GuardsPro’s user-friendly interface sets it apart from others. It has truly been a game changer for my security guards and clients as well.",
            personImg: personF,
            person: "Timothy Huang",
            role: "Steadfast Alliance Inc",
        }
    ];

    return (
        <section className="bg-[#F5FAFF]">
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 m-auto py-8 lg:py-[80px]">
                <h2 className="mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">
                    See What Our Clients Say About GuardsPro
                </h2>
                <div className="grid grid-cols-12 gap-6 mt-10 2xl:mt-16">
                    {guardsProFeatures.map((story, index) => (
                        <div key={index} className="contents">
                            <div className="col-span-12 md:col-span-6 xl:col-span-4 bg-[#FFFFFF] p-[15px] gap-[48px] rounded-[32px] flex flex-col">
                                <div className="flex flex-col h-full p-4 xl:p-6 2xl:p-10">
                                    <span className="text-[#E8EEFB] mb-3">
                                        <QuoteIcon size="44px" color="currentColor" />
                                    </span>
                                    <p className="text-[22px] xl:text-[24px] leading-[30px] xl:leading-[32px] tracking-[-0.5px] font-semibold text-[#1A1A1A]">{story.description}</p>
                                    <div className='w-14 bg-[#D0D5DD] rounded-3xl h-1 mt-8 lg:mt-12'></div>
                                    <div className="flex items-center gap-3 mt-auto pt-4 lg:pt-8">
                                        <div className="w-18">
                                            <Image src={story.personImg} alt={`${story.personImg} avatar`} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-[20px] leading-[30px] tracking-[0] text-[#0C2459]">
                                                {story.person}
                                            </p>
                                            <p className="text-[18px] leading-[28px] tracking-[0] font-medium text-[#667085] whitespace-nowrap">
                                                {story.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ClientReviews