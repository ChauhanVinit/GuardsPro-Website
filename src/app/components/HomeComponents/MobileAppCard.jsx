import React from "react";
import Image from "next/image";
import Link from "next/link";
import Tag from "./Tag";
import Heading from "./Heading";
import Button from "@/app/utils/Button";
import { ArrowRight } from "@/app/data/hugeicons";

const MobileAppCard = ({
  tag,
  title,
  description,
  buttonText,
  appStoreLink,
  playStoreLink,
  image,
  imageClass,
  gradientBg,
  appStoreIcon,
  playStoreIcon,
}) => (
  <div className={`relative col-span-6 p-[50px] rounded-[40px] ${gradientBg}`}>
    <Tag title={tag} />
    <Heading title={title} className="!mt-2" />
    <p className="text-sm lg:text-base xl:text-lg 2xl:text-xl  font-normal text-[#344054] mt-6 mb-8">{description}</p>
    <Button variant="outline" icon={ArrowRight} iconPosition="right" className="!min-w-[211px]">
      {buttonText}
    </Button>
    <div className="w-full mt-[200px] inline-flex items-center gap-3">
      <Link href={appStoreLink}s target="_blank">
        <div className="inline-flex items-center justify-center w-[70px] h-14 rounded-2xl bg-white border-[0.58px] border-[#D0D5DD]">
          <Image src={appStoreIcon} alt="App Store" className="w-7 h-7" />
        </div>
      </Link>
      <Link href={playStoreLink} target="_blank">
        <div className="inline-flex items-center justify-center w-[70px] h-14 rounded-2xl bg-white border-[0.58px] border-[#D0D5DD]">
          <Image src={playStoreIcon} alt="Play Store" className="w-7 h-7" />
        </div>
      </Link>
    </div>
    <Image src={image} alt={tag} className={imageClass} />
  </div>
);

export default MobileAppCard; 