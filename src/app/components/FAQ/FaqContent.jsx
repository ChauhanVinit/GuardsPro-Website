"use client"
import React, { useState } from "react";
import Link from "next/link";
import { PlusIcon } from '../../data/hugeicons'
const FaqContent = () => {
    const faqsData = [
        {
            question: "What Is Guardspro?",
            answer: "GuardsPro is an easy to use and cost-effective cloud based security guard management platform. It is designed to streamline security guard company operations and communication between the company, guards, and clients. GuardsPro allows security guard companies to eliminate the native paperwork process of gathering information.",
        },
        {
            question: "Is there any Contract to be signed?",
            answer: "No, we do not believe in tying the customer with long term contracts and that is the reason we charge on a monthly basis which means you can cancel your service anytime you like.",
        },
        {
            question: "How does GuardsPro work?",
            answer: "GuardsPro is a security patrol solution that provides real-time data to manage your security patrol operations with a user-friendly interface. The app is designed to improve security guard’s performance and simplify communication flow in your organization. This mobile and web-based software connect guards on-site to the security managers and clients.",
        },
        {
            question: "How Long Is The Free Trial?",
            answer: "You get GuardsPro’s 30 days free trial on signing up. You can buy the full subscription after experiencing the power of simplicity GuardsPro offers.",
        },
        {
            question: "Is My Data Secure?",
            answer: (
                "Your data is totally secure. GuardsPro uses cloud-based databases that are totally reliable. The data can only be accessed with trusted authentication. You can control the data accessible by the guards and clients to maintain confidentiality."
            ),
        },
        {
            question: "Do I Need A New Device For Using GuardsPro?",
            answer: (
                "No, you can download and install GuardsPro on your present devices."
            ),
        },
        {
            question: "What Is A QR Code?",
            answer: (
                "A unique QR code is assigned to each guard which has to be scanned wherever he checks in or out on site. This cuts out the hassle of manually updating the task completion."
            ),
        },
        {
            question: "How Many Guards Can I Add?",
            answer: (
                "You can add as many guards as you like, we charge you based on number of active guards at $10 per month for our standard plan."
            ),
        },
        {
            question: "Can I schedule and reschedule the security patrols?",
            answer: (
                "Yes, you can simply schedule or make changes in the present tours on the app. The guards will be informed in real-time so you don’t have to communicate the changes individually."
            ),
        },
        {
            question: "Can I track GPS location of my guards?",
            answer: (
                "Yes, with the live tracker feature you can stay updated with the GPS location of your guards. Since the location is tracked using the smartphone carried, the guard can be tracked even when he is not in/near his vehicle."
            ),
        },
        {
            question: "Can guards clock in/out when they are not on-site?",
            answer: (
                "No, the guards can only clock in/out when they are on site. This makes sure that the patrol data is always accurate and no scheduled site is skipped."
            ),
        },
        {
            question: "Do clients automatically get the reports?",
            answer: (
                "No, only reports approved by the admin are sent to the client."
            ),
        },
        {
            question: "How can I reach the support center?",
            answer: (
                <>
                    In case of any query, you can reach out to our help center. You can live chat with our customer support or email us with your queries at <Link href={'mailto:contact@guardspro.com'} className="text-primary font-semibold">contact@guardspro.com</Link>
                </>
            ),
        },
        {
            question: "How much does GuardsPro cost? ",
            answer: (
                "We are proud to say that GuardsPro is the most cost-effective security guard management system available on the market. We only charge starting at $10 per guard and you can add as many guards as you like. We only charge based on per active security guards."
            ),
        },
        {
            question: "Can I add multiple clients?",
            answer: (
                "Yes, with GuardsPro you can include as many clients and post sites as you like, there is no limit. We do not cap the number of clients or post sites."
            ),
        },
        {
            question: "What regions is GuardsPro available?",
            answer: (
                "GuardsPro is available worldwide. It is a cloud-based software that can be used globally without any geographical restrictions."
            ),
        },

        {
            question: "Can I cancel my subscription anytime? Is there any contract?",
            answer: (
                "We do not believe in tying the customer with long-term contracts and that is the reason we charge on a monthly basis which means if you don't like our system then you can cancel your service anytime."
            ),
        }, {
            question: "Can the software be used on smart phones and laptops both? ",
            answer: (
                "The GuardsPro app used by the guards can be used on the smartphones they carry on the site while the dashboard used for admin purposes can be accessed both on a laptop and smartphone."
            ),
        },
        {
            question: "What hardware is required to run the software?",
            answer: (
                "To use GuardsPro all you need is a smartphone (Android or iOS) or a PC/laptop. It runs on all operating systems."
            ),
        },
        {
            question: "Do security guards need training to use the app?",
            answer: (
                "No additional training is required. GuardsPro is designed to be convenient and simple. The security guards can learn to use the app within minutes."
            ),
        },
        {
            question: "Can I create a dispatcher?",
            answer: (
                "Yes, GuardsPro allows your staff to easily attend dispatch calls coming in from multiple sources and take appropriate actions. You can follow up to check the status of each dispatch call."
            ),
        },
        {
            question: "Do the guard devices need to be online while using the service?",
            answer: (
                "For accurate results it is advisable that the guards should be online otherwise the results may be different from the actual ones."
            ),
        },
        {
            question: " What is the maximum number of clients I can add? ",
            answer: (
                "In GuardsPro you can include as many clients and post sites as you like, there is no limit. At GuardsPro we do not charge you based on a number of clients, we charge you based on the number of guards."
            ),
        },
        {
            question: "Can I edit the reports before I send them to the client?",
            answer: (
                "Yes, you can edit the reports before they are shared with the clients."
            ),
        },
    ];

    const [openIndex, setOpenIndex] = useState(0);
    const toggle = (index) => setOpenIndex(openIndex === index ? null : index);
    return (
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-8 md:py-10   flex flex-col gap-4 md:gap-6">
            {faqsData.map((item, index) => (
                <div key={index} onClick={() => toggle(index)} className="cursor-pointer p-4 sm:p-6 rounded-2xl shadow-[0px_7px_12px_-5px_rgba(0,0,0,0.07)] border border-[#EAECF0]">
                    <div className="flex items-center justify-between gap-4 md:gap-6">
                        <div className={"flex items-start gap-4 justify-between"}>
                            <h3 className={`capitalize font-semibold text-base xl:text-lg 2xl:text-xl ${openIndex === index ? "text-brand" : "text-dark"}`}>
                                {item.question}
                            </h3>
                        </div>
                        <div className={`relative -top-0.5 inline-block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.68,0.06)] origin-center ${openIndex === index ? "rotate-45" : "rotate-0"}`}>
                            <PlusIcon />
                        </div>
                    </div>
                    <div
                        className={`transition-all duration-300 overflow-hidden ease-[cubic-bezier(0.4,0,0.68,0.06)] ${openIndex === index
                            ? "max-h-[1000px] opacity-100 pt-2"
                            : "max-h-0 opacity-0 pt-0"
                            }`}>
                        <p className="text-sm xl:text-base 2xl:text-lg font-normal text-gray">
                            {item.answer}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default FaqContent