export const ArrowRight = ({ size = "16px", color = "#1C1C1C" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" className="stroke-current" >
    <path d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
export const ArrowUpRight = ({ size = "16px", className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" className={className}>
    <path d="M16.5 7.5L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 6.18791C8 6.18791 16.0479 5.50949 17.2692 6.73079C18.4906 7.95209 17.812 16 17.812 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
export const ArrowDown = ({ size = "24px", color = "#1C1C1C" }) => (
    <svg width={size} height={size} viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.9668 1L5.9668 5L9.9668 1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

)
export const AngleLeft = ({ size = "24px", className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" className={className}>
    <path d="M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


export const AngleRight = ({ size = "24px", className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" className={className}>
    <path d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StarIcon = ({ size = "16px", color = "#FFCC00" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} color={color} fill={color}>
        <path d="M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)
export const MenuIcon = ({ size = "28px", color = "#FFFFFF" }) => (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.4585 14L23.6252 14" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.5 7H23.625" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.5 21H23.625" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

export const CloseIcon = ({ size = "18px", color = "#0C2459" }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 2.23062L16.2305 16.4611" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 16.2305L16.2305 2" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

export const PLCircleIcon = ({ size = "21px", color = "#0C2459" }) => (
    <svg width={size} height={size} viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.5 1.5C15.7459 1.5 20 5.75315 20 11C20 16.2469 15.7459 20.5 10.5 20.5C5.25315 20.5 1 16.2469 1 11C1 5.75315 5.25315 1.5 10.5 1.5Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.5 10.9951C13.5 10.184 9.34253 7.58912 8.87091 8.0557C8.3993 8.52228 8.35395 13.424 8.87091 13.9346C9.38787 14.4469 13.5 11.8063 13.5 10.9951Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

export const TickIcon = ({ size = "12px", color = "#ffffff" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} color={color} fill="none">
        <path d="M5 14L8.5 17.5L19 6.5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
)

export const ChatBubbleIcon = ({ size = "23px", color = "#0C2459" }) => (
    <svg width={size} height={size} viewBox="0 0 23 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.5714 18.0699C15.5152 21.1263 10.9898 21.7867 7.28642 20.074C6.73971 19.8539 6.29148 19.676 5.86537 19.676C4.67849 19.683 3.20117 20.8339 2.43336 20.067C1.66555 19.2991 2.81726 17.8206 2.81726 16.6266C2.81726 16.2004 2.64642 15.7602 2.42632 15.2124C0.712831 11.5096 1.37411 6.98269 4.43026 3.92721C8.3316 0.0244319 14.67 0.0244322 18.5714 3.9262C22.4797 7.83501 22.4727 14.1681 18.5714 18.0699Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.4395 11.413H15.4485" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.4302 11.413H11.4392" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.42139 11.413H7.43039" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

export const AboutIcon = ({ size = "21px", color = "#0C2459" }) => (
    <svg width={size} height={size} viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.5 0.750122C15.608 0.750122 19.75 4.89112 19.75 10.0001C19.75 15.1081 15.608 19.2501 10.5 19.2501C5.391 19.2501 1.25 15.1081 1.25 10.0001C1.25 4.89112 5.391 0.750122 10.5 0.750122Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5049 13.797L10.5049 9.378" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5049 6.20325L10.4949 6.20325" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)
export const QuoteIcon = ({ size = "44px", color = "#E8EEFB" }) => (
    <svg width={size} height={size} viewBox="0 0 44 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1144_77354)">
            <path d="M43.5421 12.0408C43.303 20.1777 39.6555 25.7992 32.7884 29.4026C29.9592 30.8879 26.9121 31.6984 23.7478 32.0988C23.5188 32.1406 23.2824 32.0936 23.0874 31.9674C22.8924 31.8412 22.7538 31.6455 22.7 31.4207C22.5634 30.9477 22.7472 30.5327 23.2434 30.3051C24.6734 29.6593 26.0498 28.9167 27.2781 27.9335C28.4576 26.989 29.4598 25.9009 29.9787 24.4543C30.4034 23.2693 30.405 22.0924 29.803 20.9575C29.4777 20.3423 29.0238 19.816 28.3274 19.6352C26.3036 19.1089 24.9549 17.7964 24.0211 16.0253C22.0688 12.3121 22.0688 7.56721 24.9565 4.00412C28.4804 -0.354894 35.014 -1.15404 39.2829 2.30572C41.4142 4.03318 42.5904 6.34184 43.1305 8.97017C43.3616 10.1019 43.4413 11.2627 43.5421 12.0408Z" fill={color} />
            <path d="M20.8661 13.1454C20.653 20.1925 16.999 25.8124 10.1286 29.4093C7.31248 30.885 4.27182 31.6938 1.13029 32.0942C0.604806 32.1604 0.20947 31.9182 0.0614232 31.4484C-0.086624 30.9786 0.0955903 30.5362 0.612942 30.3005C2.07715 29.6354 3.47139 28.8814 4.71597 27.8692C5.85479 26.9441 6.81466 25.8802 7.31899 24.4788C7.74198 23.3116 7.75988 22.1492 7.18559 21.0191C7.01384 20.6516 6.76155 20.3268 6.44715 20.0684C6.13276 19.8101 5.76419 19.6246 5.36835 19.5257C4.17215 19.1992 3.11811 18.4897 2.36998 17.5076C-1.55733 12.5997 -0.903324 3.93495 6.5999 0.878802C11.8352 -1.25227 17.435 1.1581 19.6866 6.42444C20.5163 8.34886 20.8482 10.3637 20.8661 13.1454Z" fill={color} />
        </g>
        <defs>
            <clipPath id="clip0_1144_77354">
                <rect width="43.5942" height="32" fill={color} transform="translate(0 0.109375)" />
            </clipPath>
        </defs>
    </svg>
)
export const PlusIcon = ({ size = "16px", color = "#000000" }) => (
   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width={size} height={size} color={color} fill="none">
    <path d="M12 4V20M20 12H4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
</svg>
)

export const SearchIcon = ({ size = "16px", color = "#000000" }) => (
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} color={color} fill="none">
    <path d="M17 17L21 21" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round" />
    <path d="M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>
)


