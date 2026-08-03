"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Button = ({
  children,
  variant = "outline",
  icon,
  leftIcon,
  rightIcon,
  iconPosition = "right",
  iconSize = "24px",
  iconColor,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  url,
  ...props
}) => {
  const baseClasses = "inline-flex items-center justify-center lg:text-lg sm:text-base text-sm gap-2 2xl:px-6 xl:px-6 lg:px-5 px-4  lg:py-[14px] py-[12px] rounded-[100px] font-semibold transition-all duration-200 ease-in-out whitespace-nowrap w-auto";

  const variantClasses = {
    solid: "bg-[#2944CC] text-white border-none",
    outline: "bg-transparent text-[#1D2939] border border-[#B4BBCC]"
  };

  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer";

  const buttonClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${disabledClasses}
    ${className}
    group
  `.trim();

  const renderIcon = (iconToRender, altText = "button icon") => {
    if (!iconToRender) return null;

    if (typeof iconToRender === 'string') {
      return (
        <Image src={iconToRender} alt={altText} width={parseInt(iconSize)} height={parseInt(iconSize)} className="flex-shrink-0"/>
      );
    }

    if (typeof iconToRender === 'function') {
      const IconComponent = iconToRender;
      return (
        <IconComponent size={iconSize} color={iconColor || (variant === 'solid' ? 'white' : '#1D2939')}/>
      );
    }

    if (React.isValidElement(iconToRender)) {
      return iconToRender;
    }

    return null;
  };

  const iconArray = Array.isArray(icon) ? icon : null;
  const hasDualIcons = (leftIcon && rightIcon) || (iconArray && iconArray.length === 2) || (icon && iconPosition === 'right' && !leftIcon && !rightIcon);

  const leftIconToUse = hasDualIcons
    ? (leftIcon || (iconArray ? iconArray[0] : null) || (icon && iconPosition === 'right' ? icon : null))
    : (iconPosition === 'left' ? icon : null);
  const rightIconToUse = hasDualIcons
    ? (rightIcon || (iconArray ? iconArray[1] : null) || (icon && iconPosition === 'right' ? icon : null))
    : (iconPosition === 'right' ? icon : null);

  const isLink = Boolean(url) && !disabled;
  const [isHovered, setIsHovered] = useState(false);

  const renderIconsWithHover = () => {
    if (leftIconToUse && rightIconToUse) {
      const size = parseInt(iconSize);
      const gap = 4;
      const totalWidth = size * 2 + gap;
      const slideDistance = size + gap;

        return (
          <span className="relative inline-flex items-center justify-center" style={{ width: `${size}px`, height: `${size}px`, minWidth: `${size}px` }}>
            {/* Left icon - HIDDEN initially (positioned to the left), slides to center (right icon's position) on hover */}
            <span
              className="absolute flex items-center justify-center pointer-events-none"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: 0,
                top: 0,
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? 'translateX(0)' : `translateX(-${slideDistance}px)`,
                transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: isHovered ? 10 : 1,
              }}
            >
              {renderIcon(leftIconToUse, "left button icon")}
            </span>
            {/* Right icon - VISIBLE initially (at center), slides right and hides on hover */}
            <span className="absolute flex items-center justify-center pointer-events-none" style={{width: `${size}px`, height: `${size}px`, left: 0, top: 0, opacity: isHovered ? 0 : 1, transform: isHovered ? 'translateX(16px)' : 'translateX(0)', transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)', zIndex: isHovered ? 1 : 10,}}>
              {renderIcon(rightIconToUse, "right button icon")}
            </span>
          </span>
        );
    }

    if (leftIconToUse && iconPosition === 'left' && !hasDualIcons) {
      return renderIcon(leftIconToUse);
    }
    if (rightIconToUse && iconPosition === 'right' && !hasDualIcons) {
      return renderIcon(rightIconToUse);
    }
    if (icon && !hasDualIcons && !Array.isArray(icon)) {
      return renderIcon(icon);
    }
    return null;
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (!disabled) {
      setIsHovered(false);
    }
  };

  if (isLink) {
    return (
      <Link href={url} className={buttonClasses} onClick={onClick} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} {...props}>
        {iconPosition === 'left' && renderIconsWithHover()}
        {children}
        {iconPosition === 'right' && renderIconsWithHover()}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={buttonClasses} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} {...props}>
      {iconPosition === 'left' && renderIconsWithHover()}
      {children}
      {iconPosition === 'right' && renderIconsWithHover()}
    </button>
  );
};

export default Button;
