"use client";
import React from "react";
import Tag from "@/app/utils/Tag";
import Heading from "@/app/utils/Heading";
import Button from "@/app/utils/Button";
import Image from "next/image";
import guardsMobileapp from "@/assets/images/Landingpage/Guards-mobile-app.avif";
import adminMobileapp from "@/assets/images/Landingpage/Home-Admin-Mobile-App.avif";
import clientMobilapp from "@/assets/images/Landingpage/Client-mobile-app.avif";
import playStore from "@/assets/images/Play-store.svg";
import appStore from "@/assets/images/App-store.svg";
import Link from "next/link";
import { ArrowRight } from "@/app/data/hugeicons";

const MobileApps = () => {
    return (
        <div className="w-full bg-[#F0F8FF]/40 xl:px-0 px-4 py-8 lg:py-10 xl:pt-16  2xl:pt-20 ">
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px]  mx-auto grid col-span-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16">
                <div className="relative col-span-1 lg:col-span-6 p-6 lg:p-10 rounded-[40px] bg-[linear-gradient(90deg,_#E9F3FF_0%,_#E9FFFE_100%)]">
                    <Tag title={"Guard Mobile App"} />
                    <h2 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">Equip Your Guards With The GuardsPro Mobile App</h2>
                    <p className="text-[18px] xl:text-[20px] leading-[28px] xl:leading-[32px] tracking-[0px] text-[#333333] font-normal mt-6 mb-8">Enable guards to check in, complete patrols, submit reports, upload photos, and stay connected with your team — all from their mobile device.</p>
                    <div className="flex flex-wrap items-center mb-4 gap-3 lg:block">
                        <Link href='/guard-tour-mobile-app'>
                            <Button variant="outline" icon={ArrowRight} iconSize="16px" className="!py-3 text-primary hover:text-white hover:bg-[#0C2459]">
                                View Details
                            </Button>
                        </Link>

                        <div className="flex items-center gap-3 lg:w-full lg:mt-[200px]">
                            <Link href="https://apps.apple.com/az/app/guardspro-security-guard-app/id1238303335" target="_blank" title="IOS Guard Mobile App">
                                <div className="inline-flex items-center justify-center w-[55px] h-[50px] lg:w-[70px] lg:h-14 rounded-2xl bg-white border border-[#D0D5DD] hover:border-[#2944CC]">
                                    <Image src={appStore} alt="appStore" className="w-6 h-6 lg:w-7 lg:h-7" />
                                </div>
                            </Link>

                            <Link href="https://play.google.com/store/apps/details?id=com.guardso_new&hl=en_IN" target="_blank" title="Android Guard Mobile App">
                                <div className="inline-flex items-center justify-center w-[55px] h-[50px] lg:w-[70px] lg:h-14 rounded-2xl bg-white border border-[#D0D5DD] hover:border-[#2944CC]">
                                    <Image src={playStore} alt="playStore" className="w-6 h-6 lg:w-7 lg:h-7" />
                                </div>
                            </Link>
                        </div>

                    </div>
                    <Image src={guardsMobileapp} alt="guardsMobileapp" className="w-full max-w-[386px] lg:absolute lg:-bottom-20 lg:-right-6" />
                </div>
                <div className="relative col-span-1 lg:col-span-6 p-6 lg:p-10 rounded-[40px] bg-[linear-gradient(90deg,_#F0F0FF_0%,_#EBEDFF_100%)]">
                    <Tag title={"Client Mobile App"} />
                    <h2 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">Give Clients Real-Time Visibility With The GuardsPro Client App</h2>
                    <p className="text-[18px] xl:text-[20px] leading-[28px] xl:leading-[32px] tracking-[0px] text-[#333333] font-normal mt-6 mb-8">Allow clients to track guard activity, view reports, monitor tasks, and stay updated on site security anytime from their phone.</p>
                    <div className="flex flex-wrap items-center mb-4 gap-3 lg:block">
                        <Link href='/client-app'>
                            <Button variant="outline" icon={ArrowRight} iconSize="16px" className="!py-3 text-primary hover:text-white hover:bg-[#0C2459]">
                                View Details
                            </Button>
                        </Link>

                        <div className="flex items-center gap-3 lg:w-full lg:mt-[200px]">
                            <Link href="https://apps.apple.com/az/app/guardspro-client-app/id1615515489" target="_blank" title="IOS Client Mobile App">
                                <div className="inline-flex items-center justify-center w-[55px] h-[50px] lg:w-[70px] lg:h-14 rounded-2xl bg-white border border-[#D0D5DD] hover:border-[#2944CC]">
                                    <Image src={appStore} alt="appStore" className="w-6 h-6 lg:w-7 lg:h-7" />
                                </div>
                            </Link>

                            <Link href="https://play.google.com/store/apps/details?id=app.guardsproclient&hl=en_IN" target="_blank" title="Android Client Mobile App">
                                <div className="inline-flex items-center justify-center w-[55px] h-[50px] lg:w-[70px] lg:h-14 rounded-2xl bg-white border border-[#D0D5DD] hover:border-[#2944CC]">
                                    <Image src={playStore} alt="playStore" className="w-6 h-6 lg:w-7 lg:h-7" />
                                </div>
                            </Link>
                        </div>

                    </div>
                    <Image src={clientMobilapp} alt="clientMobilapp" className="w-full max-w-[391px] lg:absolute lg:-bottom-16 lg:-right-7 " />
                </div>
            </div>

            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto mt-[38px] lg:mt-[100px]">
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 items-center px-4 py-6 lg:p-0 gap-4 lg:gap-0 xl:gap-6 rounded-[32px] bg-gradient-to-r from-[#FFF1E9] to-[#F8FFE9]">
                    <div className="col-span-12 lg:col-span-6 text-center lg:text-left mt-2 lg:mt-0">
                        <Image src={adminMobileapp} alt="adminMobileapp" className="w-full max-w-[385px] mx-auto lg:relative lg:-bottom-15"/>
                    </div>
                    <div className="col-span-12 lg:col-span-6 text-left lg:text-left">
                        <Tag title={"Admin Mobile App"} />
                        <h2 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">Empower Your Admins to Manage Security Operations From Anywhere</h2>
                        <p className="text-[18px] xl:text-[20px] leading-[28px] xl:leading-[32px] tracking-[0px] text-[#333333] font-normal mt-6 mb-8">Let admins monitor guards, approve reports, manage schedules, and stay connected with teams—all from their mobile devices.</p>
                        <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-start">
                            <Link href="/admin-mobile">
                                <Button variant="outline" icon={ArrowRight} iconSize="16px" className="whitespace-nowrap text-primary hover:text-white hover:bg-[#0C2459]">
                                    View Details
                                </Button>
                            </Link>
                            <Link href="https://apps.apple.com/in/app/guardspro-admin-app/id6753790000" target="_blank" title="IOS Admin Mobile App">
                                <div className="inline-flex items-center justify-center w-[70px] h-14 rounded-2xl bg-white border border-[#D0D5DD] hover:border-[#2944CC] transition">
                                    <Image src={appStore} alt="appStore" className="w-7 h-7" />
                                </div>
                            </Link>
                            <Link href="https://play.google.com/store/apps/details?id=app.guardsproadmin&hl=en" target="_blank" title="Android Admin Mobile App">
                                <div className="inline-flex items-center justify-center w-[70px] h-14 rounded-2xl bg-white border border-[#D0D5DD] hover:border-[#2944CC] transition">
                                    <Image src={playStore} alt="playStore" className="w-7 h-7" />
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MobileApps