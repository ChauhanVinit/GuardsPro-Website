"use client";
import React, { useState } from "react";
import BannerBg from "@/assets/images/gwpHeroBg.png";
import Image from "next/image";
import technicalSupport from "../../assets/images/Technical-Support.svg";
import generalQuestion from "../../assets/images/General-Question.svg";
import contactSales from "../../assets/images/Contact-Sales.svg";
import Link from "next/link";
import Input from "../utils/Input";
import Textarea from "../utils/Textarea";
import Checkbox from "../utils/Checkbox";
import Button from "@/app/utils/Button";
import { ArrowRight } from "../data/hugeicons";
import FreeTrial from "../components/HomeComponents/FreeTrial";
import { submitContactForm } from "@/lib/firestore-forms";
import { showErrorToast, showSuccessToast } from "@/app/utils/toast";
import Dropdown from "../utils/Dropdown";
import { positionOptions } from "../data/positionOptions";
import { getFormDropdownBtnStyle } from "../utils/formDropdownStyle";

const contactFeatures = [
  {
    image: technicalSupport,
    title: "Find Answers",
    desc: "Browse step-by-step guides, and troubleshooting articles to  find the answers you need.",
    btnText: "Find Answers",
    linkHref: "https://support.guardspro.com/hc/en-us",
  },
  {
    image: generalQuestion,
    title: "General Question",
    desc: "Write to us about the questions you have, and let us help resolve your doubts.",
    btnText: "Get Answer",
    linkHref: "https://support.guardspro.com/hc/en-us/requests/new",
  },
  {
    image: contactSales,
    title: "Contact Sales",
    desc: "Let our sales team guide you through our plans and find the right match for your business.",
    btnText: "Book a Demo",
    linkHref: "/demo-request",
  },
];

const formConfig = {
  formFields: [
    {
      label: "Full Name*",
      name: "fullName",
      type: "text",
      placeholder: "Full Name",
    },
    {
      label: "Company*",
      name: "company",
      type: "text",
      placeholder: "Company Name",
    },
    {
      label: "Position*",
      name: "position",
      type: "select",
      placeholder: "Select Position",
    },
    {
      label: "Email*",
      name: "email",
      type: "email",
      placeholder: "Enter Email",
    },
    {
      label: "Phone Number*",
      name: "phone",
      type: "tel",
      placeholder: "Enter Phone Number",
    },
    {
      label: "Message*",
      name: "message",
      type: "textarea",
      placeholder: "Write Message Here...",
    },
  ],
  consentText:
    "By clicking submit below, you consent to storing and processing your personal information.",
};

const isOnlyLetters = (value) => /^[A-Za-z\s]+$/.test(value);
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidPhone = (value) => /^[0-9]{10,14}$/.test(value);

const initialFormData = {
  fullName: "",
  company: "",
  position: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
};

const Contact = () => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleDropdownSelect = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleCheckbox = (checked) => {
    setFormData((prev) => ({
      ...prev,
      consent: checked,
    }));
    if (checked) {
      setErrors((prev) => ({ ...prev, consent: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    let error = "";

    if (!value.trim()) {
      error = `${name
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())} is Required`;
    } else {
      if (name === "fullName" && !/^[A-Za-z\s]+$/.test(value)) {
        error = "Full Name Should Contain Only Letters";
      }

      if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Invalid Email Address";
      }

      if (name === "phone" && !/^[0-9]{10}$/.test(value)) {
        error = "Invalid Phone Number";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is Required";
    } else if (!isOnlyLetters(formData.fullName)) {
      newErrors.fullName = "Name Should Contain Only Letters";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company Name is Required";
    }

    if (!formData.position.trim()) {
      newErrors.position = "Position is Required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is Required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Enter a Valid Email ID";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is Required";
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = "Enter a Valid Phone Number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is Required";
    }

    if (!formData.consent) {
      newErrors.consent = "Please accept the consent checkbox to continue.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContactForm(formData);

      setFormData(initialFormData);
      showSuccessToast(
        "Thank you! Your message has been submitted successfully.",
        "Message sent",
      );
    } catch (error) {
      console.error("Contact form submission failed:", error);
      showErrorToast(
        error.message?.includes("not configured") || error.message?.includes("Firebase web config is missing")
          ? "Form service is not configured. Please contact support."
          : "Unable to submit the form. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <>
      <div className="relative overflow-hidden pt-24 lg:pt-[80px]  pb-10 xl:pb-16 2xl:pb-[100px]">
        <Image src={BannerBg} alt='Main Banner' fill priority className='absolute inset-0 w-full h-full object-cover z-10' />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]" />
        <div className="relative z-10 max-w-[720px] lg:max-w-[900px] xl:max-w-[1000px] mx-auto px-4 text-center">
          <h1 className='text-[28px] lg:text-[51px] leading-[36px] lg:leading-[62px] tracking-[-1px] text-[#1A1A1A] font-semibold capitalize text-center'>We’d Love to Hear From You!</h1>
          <p className="text-center mt-4 lg:mt-6 text-[20px] lg:text-[22px] leading-[26px] lg:leading-[28px] tracking-[-0.5px] text-[#1A1A1A] font-medium max-w-[520px] mx-auto">Fill out the form below, and a member of our team will reach out to you as soon as possible</p>

          <div className="mt-10 lg:mt-14 w-[700px] bg-[#ffffff] border border-[#DBDBDB] rounded-[40px] shadow-[0px_3.26px_43.98px_0px_rgba(0,0,0,0.06)] p-[40px] flex flex-col gap-[32.58px] text-left mx-auto">
            <h4 className="text-[24px] leading-[30px] tracking-[-0.5px] font-semibold text-[#1D2939] pb-4 text-center">
              Get in Touch with us
            </h4>
            <form
              onSubmit={handleSubmit}
              autoComplete="off"
              className="mt-4 space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {formConfig.formFields.map((field) => {
                  const isFullWidth =
                    field.type === "textarea" || field.name === "position";

                  return (
                    <div
                      key={field.name}
                      className={isFullWidth ? "lg:col-span-2" : ""}
                    >
                      <label className="text-[11.4px] leading-[16.29px] tracking-[0px] text-[#1D2939] mb-[8.14px] font-bold capitalize block">
                        {field.label}
                      </label>

                      {field.type === "textarea" ? (
                        <Textarea
                          name={field.name}
                          placeholder={field.placeholder}
                          value={formData[field.name]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          autoComplete="off"
                          className={`w-full border-[0.81px] border-[#B4BBCC] bg-white px-[13.03px] py-[14.66px] text-[13.03px] leading-[19.55px] tracking-[-0.41px] font-semibold text-[#475467] p-2 rounded-[6.52px] ${errors[field.name] ? "border-red-500" : "border-gray-300"}`}
                        />
                      ) : field.type === "select" ? (
                        <Dropdown
                          name={field.name}
                          options={positionOptions}
                          value={formData[field.name]}
                          placeholder={field.placeholder}
                          onSelect={handleDropdownSelect}
                          onBlur={handleBlur}
                          error={Boolean(errors[field.name])}
                          btnStyle={getFormDropdownBtnStyle(
                            Boolean(errors[field.name]),
                          )}
                        />
                      ) : (
                        <Input
                          name={field.name}
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.name]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          autoComplete="off"
                          className={`border-[0.81px] border-[#B4BBCC] bg-white px-[13.03px] py-[14.66px] text-[13.03px] leading-[19.55px] tracking-[-0.41px] font-semibold text-[#475467] rounded-[6.52px] w-full ${errors[field.name] ? "border-red-500" : ""}`}
                        />
                      )}

                      {errors[field.name] && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div>
                <Checkbox
                  label={formConfig.consentText}
                  checked={formData.consent}
                  onChange={handleCheckbox}
                />
                {errors.consent && (
                  <p className="text-red-500 text-xs mt-1">{errors.consent}</p>
                )}
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="solid"
                  icon={ArrowRight}
                  iconPosition="right"
                  iconSize="16px"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#2F4ED8] text-white font-semibold text-sm lg:text-base hover:bg-[#1F3399] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </form>
          </div>

          
        </div>
      </div>

      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto px-4">
        <div className='mt-12 lg:mt-[80px] mb-[60px] mx-auto'>
          <p className="max-w-[620px] mx-auto text-center text-[20px] leading-[32px] tracking-[0px] text-[#333333] font-normal">Have questions? Reach out to us for prompt assistance from our experts, ready to provide answers and support at every step.</p>
        </div>
      </div>

      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto px-4 mb-[60px] lg:mb-[100px]">
        <div className='mt-10 2xl:mt-[60px] grid grid-cols-12 gap-6'>
          {contactFeatures.map((item, idx) => (
            <div key={idx} className='col-span-12 md:col-span-6 lg:col-span-4 bg-white p-6 lg:p-10 rounded-2xl shadow-[0_11px_20px_0_rgba(87,87,87,0.05)]'>
              <Image src={item.image} alt={item.title} className='w-[64px] h-[64px]' />
              <h3 className='jakarta-sans text-[22px] lg:text-[26px] xl:text-[28px] !leading-[30px] lg:!leading-[34px] text-[#1D2939] font-bold mt-6 pb-4 border-b border-[#B4BBCC]/50'>
                {item.title}
              </h3>
              <p className='pt-4 jakarta-sans text-sm lg:text-base font-normal !leading-[26px] lg:!leading-[30px] text-[#344054]'>
                {item.desc}
              </p>

              <Link href={item.linkHref || "#"} className="mt-6 lg:mt-8 flex justify-start">
                <Button type="submit" variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="gap-2 !px-0 !2xl:px-0 !xl:px-0 !lg:px-0  py-4 jakarta-sans font-semibold !text-[18px] !leading-[20px] !tracking-[0px] !text-[#2944CC] !bg-transparent">
                  {item.btnText}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <FreeTrial />
    </>
  )
}

export default Contact