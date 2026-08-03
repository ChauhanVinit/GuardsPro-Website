"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowDown } from "../data/hugeicons";

const Dropdown = ({
  options = [],
  className = "",
  height = "",
  btnStyle = "",
  placeholder = "Select an option",
  name,
  onSelect,
  value,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleOptionSelect = (option) => {
    if (onSelect) onSelect(name, option.name);
    setMenuOpen(false);
  };

  const selectedOption = value || placeholder;

  return (
    <div className={`relative ${className}`} ref={menuRef}>
      <button onClick={toggleMenu} type="button"
        className={`w-full flex min-h-14 border border-[#B4BBCC] rounded-lg bg-white items-center justify-between px-4  outline-none ring-0 placeholder:text-[#475467] jakarta-sans  text-base font-normal   ${selectedOption === placeholder
          ? "text-[#475467]"
          : "text-dark"
          } gap-2 smooth ${btnStyle} ${height || "h-[50px]"}`}>
        {selectedOption}

        <span className={`rotate-0  transition-all duration-300 ease-in-out ${menuOpen ? "rotate-180" : ""}`}>
          <ArrowDown size="12px" color="#1D2939" />
        </span>
      </button>

      {menuOpen && (
        <div className="flex flex-col gap-1 origin-top absolute top-[calc(100%+3px)] w-full bg-white z-40 border border-[#B4BBCC] rounded-xl p-3 shadow-sm  transition-all duration-200 ease-in-out max-h-40 overflow-y-auto invisible-scroll">
          {options.map((option) => (
            <button key={option.id} onClick={() => handleOptionSelect(option)} type="button"
              className={`outline-none p-2 rounded-md hover:bg-[#EDEFFE] w-full text-left text-dark text-sm jakarta-sans font-semibold transition-all duration-200 ease-in-out ${selectedOption === option.name
                ? "bg-[#EDEFFE]"
                : "bg-transparent"
                }`}>
              {option.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;

