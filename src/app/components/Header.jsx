"use client";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import logo from "../../assets/images/GP-Updated-Logo.svg";
import logoDark from "../../assets/images/GP-Updated-Logo.svg";
import signup from "@/assets/images/Header-Signup-Icon.svg";
import viewdemo from "@/assets/images/Header-View-Demo.svg";
import Image from "next/image";
import { navs as navData } from "../data/navs";
import IntegrationSection from "../components/IntegrationSection";
import {
  ArrowDown,
  ArrowRight,
  MenuIcon,
  CloseIcon,
  PLCircleIcon,
  ChatBubbleIcon,
  AboutIcon,
} from "../data/hugeicons";

const Header = ({ light = false }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [mobileView, setMobileView] = useState("root"); // 'root' | 'platforms' | 'industries' | 'company'
  const [mobileSlideDir, setMobileSlideDir] = useState("forward"); // 'forward' | 'back'
  const [isHovered, setIsHovered] = useState(false);

  const useLightTheme = isScrolled || light || openMobileMenu;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMobileMenu();
      }
    };
    if (openMobileMenu) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openMobileMenu]);

  useEffect(() => {
    if (openMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [openMobileMenu]);

  const openMenu = (index) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenIndex(index);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenIndex(null);
    }, 120);
  };

  const handleMenuClick = () => {
    setOpenIndex(null);
    closeMobileMenu();
  };

  const closeMobileMenu = () => {
    setOpenMobileMenu(false);
    setMobileView("root");
  };

  const goToSection = (view) => {
    setMobileSlideDir("forward");
    setMobileView(view);
  };

  const goBackToRoot = () => {
    setMobileSlideDir("back");
    setMobileView("root");
  };

  const renderNavItem = (item, index) => {
    const NavComponent = item.path ? Link : "span";
    const navProps = item.path ? { href: item.path } : {};
    const mainNavName = typeof item.name === "string" ? item.name.toLowerCase() : "";
    const gridColsClass =
      mainNavName === "platforms"
        ? "grid-cols-3"
        : mainNavName === "solutions"
          ? "grid-cols-2"
          : "grid-cols-3";

    const hideAllProducts = item.menuName === "Industries" || item.menuName === "Resources";
    const middleColSpan = hideAllProducts ? "col-span-9" : "col-span-6";

    return (
      <div key={index} className="group" onMouseEnter={() => openMenu(index)} onMouseLeave={scheduleCloseMenu}>
        <NavComponent
          {...navProps}
          className={`px-4 py-3 inline-flex items-center gap-2 font-semibold capitalize cursor-pointer group-hover:text-[#2944CC] transition-colors duration-300 ease-in-out ${useLightTheme ? "text-[#1A1A1A]" : "text-white"} ${item.path ? "" : "pointer-events-none"}`}>
          {item.name}
          {item.subnavs && item.subnavs.length > 0 && (
            <div className="inline-flex transition-transform duration-300 group-hover:rotate-180">
              <ArrowDown size="12px" color="currentColor" />
            </div>
          )}
        </NavComponent>

        {item.subnavs && item.subnavs.length > 0 && (
          <div className={`absolute group border-t border-[#F0F0F0] left-0 top-full w-full z-30 transition-all duration-200 ease-out transform-gpu ${openIndex === index ? "opacity-100 translate-y-0 visible pointer-events-auto" : "opacity-0 translate-y-4 invisible pointer-events-none"
            }`} onMouseEnter={() => openMenu(index)} onMouseLeave={scheduleCloseMenu}>
            <div className="pt-6 pb-6 px-12 bg-white shadow-[0px_30px_40px_0px_rgba(31,149,225,0.2)]">
              <div className="max-w-[1240px] mx-auto grid grid-cols-12 gap-6 xl:gap-8">
                {!hideAllProducts && item.menuName !== "Industries" && item.menuName !== "Resources" && (
                  <div className="col-span-3 p-5 bg-[#F5FAFF] rounded-[24px] flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-[#0057C2] text-[13px] uppercase tracking-[1px] mb-6 relative">
                        All Products
                        <div className="absolute left-0 top-6 w-6 h-0.5 bg-[#0057C2] rounded-full"></div>
                      </h3>
                      <div className="flex flex-col gap-1">
                        {item.products?.map((product, i) => (
                          <Link key={i} href={product.path} onClick={handleMenuClick} className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white transition-colors">
                            <div className="w-10 h-10 rounded-full bg-[#EBF6FF] flex items-center justify-center flex-shrink-0">
                              <Image src={product.icon} alt={product.name} className="w-8 h-8 object-contain" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[14px] leading-[20px] font-semibold text-[#1A1A1A] tracking-[0px]">
                                {product.name}
                              </span>
                              <span className="text-[12px] leading-[16px] tracking-[0px] text-[#666666] mt-0.5">
                                {product.slug}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className={middleColSpan}>
                  <div className="py-5">
                    <h3 className="font-semibold text-brand text-[13px] uppercase tracking-[1px] mb-6 relative">
                      {item.menuName}
                      <div className="absolute left-0 top-6 w-6 h-0.5 bg-brand rounded-full"></div>
                    </h3>
                    {item.menuName === "Modules" ? (
                      <div className="grid grid-cols-3 gap-1">
                        <div className="flex flex-col">
                          {item.subnavs.slice(0, 5).map((subnav, subIndex) => (
                            <Link key={subIndex} href={subnav.path} onClick={handleMenuClick} className="group/nav px-3 py-3.5 rounded-2xl hover:bg-[#EBF6FF] transition-colors">
                              <div className="flex items-start gap-3 w-full">
                                {subnav.icon && (
                                  <Image src={subnav.icon} alt={subnav.name} className="min-w-6 w-6 h-6 object-contain" />
                                )}
                                <div className="flex flex-col w-full">
                                  <h3 className="text-[14px] leading-[16px] tracking-[0px] text-[#1A1A1A] pb-1 w-full flex items-center justify-between font-semibold group-hover/nav:text-brand transition-colors">
                                    {subnav.name}
                                    <div className="opacity-0 group-hover/nav:opacity-100 transition-opacity duration-200 lg:block hidden">
                                      <ArrowRight size="13px" color="currentColor" />
                                    </div>
                                  </h3>
                                  <p className="text-[11px] leading-[16px] text-[#666666] font-normal group-hover:text-[#1A1A1A] transition-colors">
                                    {subnav.slug}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        {/* Column 2 */}
                        <div className="flex flex-col">
                          {item.subnavs.slice(5, 10).map((subnav, subIndex) => (
                            <Link key={subIndex} href={subnav.path} onClick={handleMenuClick} className="group/nav px-3 py-3.5 rounded-2xl hover:bg-[#EBF6FF] transition-colors">
                              <div className="flex items-start gap-3 w-full">
                                {subnav.icon && (
                                  <Image src={subnav.icon} alt={subnav.name} className="min-w-6 w-6 h-6 object-contain" />
                                )}
                                <div className="flex flex-col w-full">
                                  <h3 className="text-[14px] leading-[16px] tracking-[0px] text-[#1A1A1A] pb-1 w-full flex items-center justify-between font-semibold group-hover/nav:text-brand transition-colors">
                                    {subnav.name}
                                    <div className="opacity-0 group-hover/nav:opacity-100 transition-opacity duration-200 lg:block hidden">
                                      <ArrowRight size="13px" color="currentColor" />
                                    </div>
                                  </h3>
                                  <p className="text-[11px] leading-[16px] text-[#666666] font-normal group-hover:text-[#1A1A1A] transition-colors">
                                    {subnav.slug}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        {/* Column 3 */}
                        <div className="flex flex-col">
                          {item.subnavs.slice(10).map((subnav, subIndex) => (
                            <Link key={subIndex} href={subnav.path} onClick={handleMenuClick} className="group/nav px-3 py-3.5 rounded-2xl hover:bg-[#EBF6FF] transition-colors">
                              <div className="flex items-start gap-3 w-full">
                                {subnav.icon && (
                                  <Image src={subnav.icon} alt={subnav.name} className="min-w-6 w-6 h-6 object-contain" />
                                )}
                                <div className="flex flex-col w-full">
                                  <h3 className="text-[14px] leading-[16px] tracking-[0px] text-[#1A1A1A] pb-1 w-full flex items-center justify-between font-semibold group-hover/nav:text-brand transition-colors">
                                    {subnav.name}
                                    <div className="opacity-0 group-hover/nav:opacity-100 transition-opacity duration-200 lg:block hidden">
                                      <ArrowRight size="13px" color="currentColor" />
                                    </div>
                                  </h3>
                                  <p className="text-[11px] leading-[16px] text-[#666666] font-normal group-hover:text-[#1A1A1A] transition-colors">
                                    {subnav.slug}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className={`grid ${gridColsClass} ${
                        item.menuName === "Solutions" || item.menuName === "Resources"
                          ? "gap-3 lg:gap-3"  
                          : "gap-3 lg:gap-3"
                      }`}>
                        {item.subnavs.map((subnav, subIndex) => (
                          <Link key={subIndex} href={subnav.path} onClick={handleMenuClick} className="group/nav px-3 py-3.5 rounded-2xl hover:bg-[#EBF6FF] transition-colors">
                            <div className="flex items-start xl:gap-2 w-full">
                              {subnav.icon && (
                                <Image src={subnav.icon} alt={subnav.name} className="min-w-6 w-6 h-6 object-contain" />
                              )}
                              <div className="flex flex-col w-full">
                                <h3 className="text-[14px] leading-[16px] tracking-[0px] text-[#1A1A1A] pb-1 w-full flex items-center justify-between font-semibold group-hover/nav:text-brand transition-colors">
                                  {subnav.name}
                                  <div className="opacity-0 group-hover/nav:opacity-100 transition-opacity duration-200 lg:block hidden">
                                    <ArrowRight size="13px" color="currentColor" />
                                  </div>
                                </h3>
                                <p className="text-[12px] leading-[16px] text-[#666666] font-normal group-hover:text-[#1A1A1A] transition-colors">
                                  {subnav.slug}
                                </p>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-span-3 py-2">
                  <h3 className={`font-semibold ${item.menuName === "Resources" ? "text-[#2944CC]" : item.menuName === "Industries" ? "text-[#2944CC]" : "text-[#2944CC]"} text-[12px] uppercase tracking-[1px] mb-6 relative`}>
                    {item.vectorBox.title}
                    <div className={`absolute left-0 top-6 w-6 h-0.5 rounded-full ${item.menuName === "Resources" ? "bg-[#2944CC]" : item.menuName === "Industries" ? "bg-[#2944CC]" : "bg-[#2944CC]"}`}></div>
                  </h3>
                  <div className={`relative flex flex-col justify-between h-auto rounded-[28px] p-[16px] overflow-hidden gap-[12px] ${item.menuName === "Resources" ? "bg-[#F2F7FF]" : item.menuName === "Industries" ? "bg-[#F2F7FF]" : "bg-[#EBF6FF]"}`}>
                    <div className="flex items-center justify-center flex-1 w-full">
                      <Image src={item.vectorBox.vector} alt={item.vectorBox.title} className="max-h-full w-full" />
                    </div>
                    <Link href={item.vectorBox.path} onClick={handleMenuClick} className={`mt-4 py-3.5 px-6 rounded-full text-base font-semibold flex items-center justify-between transition-all duration-200 ${item.menuName === "Resources" ? "text-[#5925DC] bg-[#F3E5FE]" : item.menuName === "Industries" ? "text-[#0057C2] bg-[#E5ECFE]" : "text-[#0057C2] bg-[#E5ECFE]"}`}>
                      {item.vectorBox.action}
                      <ArrowRight size="16px" color="currentColor" />
                    </Link>
                  </div>
                </div>
                <div className="col-span-12">
                  <IntegrationSection onClick={handleMenuClick} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMobileRootContent = () => {
    const topSections = [
      { label: "Platforms", view: "platforms" },
      { label: "Modules", view: "modules" },
      { label: "Solutions", view: "industries" },
      { label: "Resources", view: "company" },
      { label: "Pricing", path: "/pricing" },
    ];

    return (
      <div className="px-4 pb-6 pt-2 h-full overflow-y-auto">
        <div className="flex flex-col">
          {topSections.map((s, i) =>
            s.path ? (
              <Link key={i} href={s.path} onClick={closeMobileMenu} className="cursor-pointer rounded flex items-center justify-between px-4 py-6 text-left w-full border-b border-[#DBDBDB]">
                <span className="text-[16px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939]">
                  {s.label}
                </span>
              </Link>
            ) : (
              <button key={i} onClick={() => goToSection(s.view)} className="cursor-pointer rounded flex items-center justify-between px-4 py-6 text-left w-full border-b border-[#DBDBDB]">
                <span className="text-[16px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939]">
                  {s.label}
                </span>
                <ArrowRight size="16px" color="#0C2459" />
              </button>
            )
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <Link href="/case-studies" onClick={closeMobileMenu} className="bg-[#F2F6FD] flex items-center justify-between px-4 h-14 rounded-[8px] text-[16px] leading-[18.85px] tracking-[0px] font-semibold text-[#1C58D9]">
            <span>Case Studies</span>
            <ArrowRight size="16px" color="currentColor" />
          </Link>
          <Link href="/guard-tour-system-benefits" onClick={closeMobileMenu} className="bg-[#EAFBF2] flex items-center justify-between px-4 h-14 rounded-[8px] text-[16px] leading-[18.85px] tracking-[0px] font-semibold text-[#12B76A]">
            <span>Benefits</span>
            <ArrowRight size="16px" color="currentColor" />
          </Link>
          <Link href="https://support.guardspro.com/" onClick={closeMobileMenu} className="bg-[#FEF9F3] flex items-center justify-between px-4 h-14 rounded-[8px] text-[16px] leading-[18.85px] tracking-[0px] font-semibold text-[#F79009]">
            <span>Support Center</span>
            <ArrowRight size="16px" color="currentColor" />
          </Link>
        </div>
      </div>
    );
  };

  const renderMobileSectionContent = (section) => {
    const sectionMap = {
      platforms: { title: "Platforms", match: "modules", type: "products" },
      modules: { title: "Modules", match: "modules", type: "subnavs" },
      industries: { title: "Solutions", match: "industries", type: "subnavs" },
      company: { title: "Resources", match: "resources", type: "subnavs" },
    };

    const meta = sectionMap[section];
    if (!meta) return null;

    const group = navData.find((n) => (n.menuName || "").toLowerCase() === meta.match);

    const sectionLabels = {
      platforms: "ALL PRODUCTS",
      modules: "ALL MODULES",
      industries: "INDUSTRIES",
      company: "COMPANY RESOURCES",
    };

    if (!group) return null;
    const items = meta.type === "products" ? group.products : group.subnavs;

    return (
      <div className="flex flex-col h-full bg-white">
        <div className="px-4 py-3 flex items-center justify-between border-b border-[#DBDBDB] shrink-0">
          <button onClick={goBackToRoot} className="py-2 inline-flex items-center gap-2 text-sm font-semibold text-[#3D507A]">
            <span className="rotate-180 text-brand">
              <ArrowRight size="16px" />
            </span>
            <span className="text-[14px] text-[#3D507A] tracking-[0px]">Back</span>
          </button>
          <h6 className="text-[24px] leading-[20px] tracking-[0px] font-semibold text-[#2944CC]">
            {meta.title}
          </h6>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-6">
          <div className="text-[12px] font-semibold text-[#2944CC] tracking-[2px] leading-[20px] mt-4 mb-2">
            {sectionLabels[section] || ""}
          </div>
          <div className="w-[24px] border-b-2 border-[#2944CC] mt-1 mb-3"></div>

          <div className="flex flex-col">
            {items.map((item, i) => (
              <Link key={i} href={item.path} onClick={closeMobileMenu} className="block p-3 gap-[12px]">
                <div className="flex items-start gap-3">
                  {item.icon && (
                    <Image src={item.icon} alt={item.name} className={`mt-[2px] ${meta.type === "products" ? "w-[32px] h-[32px]" : "w-[20px] h-[20px]"}`} />
                  )}
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#1A1A1A] leading-[20px] tracking-[0px] mb-0.5">
                      {item.name}
                    </div>
                    {item.slug && (
                      <div className="text-[12px] text-[#666666] leading-[16px] tracking-[0px]">
                        {item.slug}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-[200] transition-colors duration-300 ${isScrolled ? "bg-white" : "bg-transparent hover:bg-white"}`}>

      <div className="relative w-full lg:py-1 py-1.5 z-50 bg-inherit">
        <div className="max-w-[1240px] mx-auto flex items-center justify-between px-4 lg:px-8 h-[64px] lg:h-20">
          <Link href="/" onClick={closeMobileMenu}>
            <Image src={useLightTheme ? logoDark : logo} alt="logo" className="lg:h-10 h-9 w-auto" />
          </Link>
          <nav aria-label="Desktop Navigation" className="hidden lg:flex items-center">
            {navData.map((item, index) => renderNavItem(item, index))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            <Link href="https://app.guardspro.com/login" className="group relative flex items-center gap-2 px-5 h-11 rounded-full bg-[#ffffff] border border-[#E1E8FA] text-[#2944CC] text-sm font-medium transition-all duration-300 hover:text-[#2F5BFF] hover:border-[#2F5BFF]">
              <span className="relative w-4 h-4 flex items-center justify-center overflow-hidden">
                <span className="absolute transition-all duration-300 ease-in-out opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                  <Image src={signup} alt="sign in" className="h-4 w-4" />
                </span>
                <span className="absolute transition-all duration-300 ease-in-out opacity-100 translate-x-0 group-hover:opacity-0 group-hover:translate-x-4">
                  <Image src={signup} alt="sign in" className="h-4 w-4" />
                </span>
              </span>
              <span className="text-[14px] leading-[16px] tracking-[0px]">Sign in</span>
            </Link>

            <Link href='/demo-request' className="hidden lg:flex group items-center gap-2 px-5 h-11 rounded-full bg-[#2944CC0D] text-[#2944CC] text-sm font-medium transition-all duration-300 hover:bg-[#dbe5ff]">
              <span className="relative w-4 h-4 flex items-center justify-center overflow-hidden">
                <span className="absolute transition-all duration-300 ease-in-out opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                  <Image src={viewdemo} alt="book demo" className="h-4 w-4" />
                </span>
                <span className="absolute transition-all duration-300 ease-in-out opacity-100 translate-x-0 group-hover:opacity-0 group-hover:translate-x-4">
                  <Image src={viewdemo} alt="book demo" className="h-4 w-4" />
                </span>
              </span>
              <span>Book a Demo</span>
            </Link>

            <button className="lg:hidden relative block w-10 h-10" onClick={() => setOpenMobileMenu((prev) => !prev)} aria-label="Toggle Mobile Menu" aria-expanded={openMobileMenu}>
              <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${openMobileMenu ? "opacity-0 scale-75" : "opacity-100 scale-100"}`}>
                <MenuIcon size="24px" color="#1c1c1c" />
              </span>
              <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${openMobileMenu ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                <CloseIcon size="22px" color="#1c1c1c" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <nav aria-label="Mobile Navigation" aria-hidden={!openMobileMenu} className={`lg:hidden absolute top-full left-0 w-full bg-white transition-all duration-300 ease-out flex flex-col shadow-lg border-t border-gray-100 ${openMobileMenu ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`} style={{ height: "calc(100vh - 64px)" }}>
        <div className="relative flex-1 overflow-x-hidden overflow-y-auto">
          <div className={`absolute inset-0 transform-gpu transition-transform duration-300 ease-out bg-white ${mobileView === "root" ? "translate-x-0" : "-translate-x-full"}`}>
            {renderMobileRootContent()}
          </div>
          <div className={`absolute inset-0 transform-gpu transition-transform duration-300 ease-out bg-white ${mobileView === "root" ? "translate-x-full" : "translate-x-0"}`}>
            {mobileView !== "root" && renderMobileSectionContent(mobileView)}
          </div>
        </div>

        <div className="py-4 px-4 bg-white border-t border-gray-100 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <Link href="/demo-request" onClick={closeMobileMenu} className="relative flex flex-col items-center grow gap-3">
              <PLCircleIcon />
              <span className="font-plus-jakarta text-[12px] leading-[15px] tracking-[2px] font-bold text-[#2944CC] text-center uppercase">
                View<br />Demo
              </span>
            </Link>
            <Link href="/contact" onClick={closeMobileMenu} className="relative after:h-10 after:w-[1px] after:absolute after:bg-[#dbdbdb] after:left-0 after:top-3 flex flex-col items-center grow gap-3">
              <ChatBubbleIcon />
              <span className="font-plus-jakarta text-[12px] leading-[15px] tracking-[2px] font-bold text-[#2944CC] text-center uppercase">
                Contact<br />Sales
              </span>
            </Link>
            <Link href="/about" onClick={closeMobileMenu} className="relative after:h-10 after:w-[1px] after:absolute after:bg-[#dbdbdb] after:left-0 after:top-3 flex flex-col items-center grow gap-3">
              <AboutIcon />
              <span className="font-plus-jakarta text-[12px] leading-[15px] tracking-[2px] font-bold text-[#2944CC] text-center uppercase">
                About<br />Us
              </span>
            </Link>
          </div>
          <Link href="https://app.guardspro.com/register" onClick={closeMobileMenu} className="flex items-center justify-center gap-2 w-full bg-[#2944CC0D] text-[#2944CC] transition-all duration-300 ease-in-out rounded-full py-3.5 text-[16px] leading-[24px] tracking-[-0.5px] font-semibold mt-6 hover:bg-[#dbe5ff]">
            <Image src={viewdemo} alt="Book a demo" className="w-4 h-4" />
            <span>Book a Demo</span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;