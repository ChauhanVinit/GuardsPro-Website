export function getFormDropdownBtnStyle(hasError = false) {
  return `w-full border-[0.81px] bg-white px-[13.03px] py-[14.66px] text-[13.03px] leading-[19.55px] tracking-[-0.41px] rounded-[6.52px] ${
    hasError ? "border-red-500" : "border-[#B4BBCC]"
  }`;
}
