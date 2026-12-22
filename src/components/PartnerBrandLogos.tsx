import React from "react";
import { PARTNER_BRANDS } from "@/data/site";

export type PartnerBrand = (typeof PARTNER_BRANDS)[number];

interface PartnerBrandLogoProps {
  brand: PartnerBrand;
  className?: string;
}

/**
 * Crisp inline SVG marks & wordmarks for all 12 authorized partner brands.
 * Rest state uses cool-slate currentColor (harmonious with the Nordic Editorial palette)
 * and sharpens smoothly on parent hover via group-hover classes.
 */
export function PartnerBrandLogo({
  brand,
  className = "h-8 w-auto",
}: PartnerBrandLogoProps) {
  switch (brand) {
    case "HP":
      return (
        <svg
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle
            cx="28"
            cy="28"
            r="26"
            className="fill-current transition-colors duration-300 group-hover:fill-[#0096D6]"
          />
          <path
            d="M22.1 8.1L14.3 39.6H19.8L22.9 26.7H26.3L23.1 39.6H28.6L32.4 24.1C33 21.9 31.4 20.2 29.1 20.2H24.5L27.5 8.1H22.1Z"
            fill="#FFFFFF"
          />
          <path
            d="M39.5 20.2H34.2L27.6 47.3H33.1L35.8 36.2H40C43.7 36.2 46.3 33.9 47.2 30.6L48.5 25.4C49.2 22.3 47.1 20.2 43.7 20.2H39.5ZM41.7 30.2C41.4 31.3 40.5 31.9 39.3 31.9H36.8L38.6 24.4H41.1C42.3 24.4 42.9 25 42.6 26.2L41.7 30.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Lenovo":
      return (
        <svg
          viewBox="0 0 108 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="1"
            y="3"
            width="106"
            height="30"
            rx="2"
            className="fill-current/8 stroke-current/25 transition-colors duration-300 group-hover:fill-[#E2231A] group-hover:stroke-[#E2231A]"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="24.5"
            className="fill-current transition-colors duration-300 group-hover:fill-white"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
            fontSize="21"
            fontWeight="700"
            letterSpacing="0.4"
          >
            L
          </text>
          <g transform="translate(33 18.5) rotate(-24)">
            <text
              x="-6"
              y="6"
              className="fill-current transition-colors duration-300 group-hover:fill-white"
              fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
              fontSize="20"
              fontWeight="700"
            >
              e
            </text>
          </g>
          <text
            x="43"
            y="24.5"
            className="fill-current transition-colors duration-300 group-hover:fill-white"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
            fontSize="21"
            fontWeight="700"
            letterSpacing="0.5"
          >
            novo
          </text>
        </svg>
      );

    case "Dell":
      return (
        <svg
          viewBox="0 0 106 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <g className="fill-current transition-colors duration-300 group-hover:fill-[#007DB8]">
            <text
              x="4"
              y="27"
              fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
              fontSize="26"
              fontWeight="900"
              letterSpacing="1"
            >
              D
            </text>
            <g transform="translate(42 18) rotate(-32)">
              <text
                x="-9"
                y="9"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
                fontSize="25"
                fontWeight="900"
              >
                E
              </text>
            </g>
            <text
              x="58"
              y="27"
              fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
              fontSize="26"
              fontWeight="900"
              letterSpacing="1"
            >
              LL
            </text>
          </g>
        </svg>
      );

    case "Apple":
      return (
        <svg
          viewBox="0 0 100 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <g className="fill-current transition-colors duration-300 group-hover:fill-[#081529]">
            {/* Classic Apple emblem */}
            <path d="M21.8 18.8C21.8 15.8 24.2 14.3 24.3 14.2C22.9 12.2 20.8 11.9 20.1 11.8C18.3 11.6 16.6 12.9 15.7 12.9C14.8 12.9 13.4 11.8 11.9 11.8C10 11.8 8.2 12.9 7.2 14.6C5.2 18.1 6.7 23.3 8.6 26.1C9.5 27.5 10.7 29 12.2 28.9C13.6 28.8 14.2 28 15.9 28C17.6 28 18.1 28.9 19.6 28.9C21.1 28.9 22.1 27.5 23 26.1C24.1 24.5 24.5 23 24.6 22.9C24.5 22.8 21.8 21.8 21.8 18.8Z" />
            <path d="M18.9 9.7C19.7 8.7 20.2 7.4 20.1 6C18.9 6.1 17.5 6.8 16.7 7.8C16 8.6 15.3 10 15.5 11.3C16.8 11.4 18.1 10.6 18.9 9.7Z" />
            <text
              x="33"
              y="25.5"
              fontFamily="system-ui, -apple-system, 'SF Pro Display', 'Segoe UI', sans-serif"
              fontSize="21"
              fontWeight="600"
              letterSpacing="-0.3"
            >
              Apple
            </text>
          </g>
        </svg>
      );

    case "Canon":
      return (
        <svg
          viewBox="0 0 98 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <text
            x="4"
            y="27"
            className="fill-current transition-colors duration-300 group-hover:fill-[#BC0024]"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="28"
            fontWeight="700"
            letterSpacing="0.8"
          >
            Canon
          </text>
        </svg>
      );

    case "Epson":
      return (
        <svg
          viewBox="0 0 112 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <text
            x="4"
            y="26.5"
            className="fill-current transition-colors duration-300 group-hover:fill-[#003399]"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
            fontSize="24"
            fontWeight="800"
            letterSpacing="2.8"
          >
            EPSON
          </text>
        </svg>
      );

    case "Samsung":
      return (
        <svg
          viewBox="0 0 140 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <text
            x="4"
            y="26"
            className="fill-current transition-colors duration-300 group-hover:fill-[#1428A0]"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
            fontSize="22"
            fontWeight="800"
            letterSpacing="2.6"
          >
            SAMSUNG
          </text>
        </svg>
      );

    case "LG":
      return (
        <svg
          viewBox="0 0 82 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle
            cx="19"
            cy="19"
            r="15.5"
            className="fill-current transition-colors duration-300 group-hover:fill-[#A50034]"
          />
          <path
            d="M19 8.5C13.2 8.5 8.5 13.2 8.5 19C8.5 24.8 13.2 29.5 19 29.5C24.8 29.5 29.5 24.8 29.5 19H21.2"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M18.5 13.5V23.2H22.2"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="14.8" r="1.5" fill="#FFFFFF" />
          <text
            x="42"
            y="27"
            className="fill-current transition-colors duration-300 group-hover:fill-[#081529]"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
            fontSize="24"
            fontWeight="800"
            letterSpacing="0.5"
          >
            LG
          </text>
        </svg>
      );

    case "Hikvision":
      return (
        <svg
          viewBox="0 0 144 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <g className="fill-current transition-colors duration-300 group-hover:fill-[#D71920]">
            <text
              x="4"
              y="26"
              fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
              fontSize="21"
              fontWeight="800"
              fontStyle="italic"
              letterSpacing="1.6"
            >
              HIKVISION
            </text>
            <rect x="6" y="29.5" width="44" height="2" rx="1" />
          </g>
        </svg>
      );

    case "Cisco":
      return (
        <svg
          viewBox="0 0 104 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Iconic Cisco 9-bar bridge */}
          <g className="fill-current transition-colors duration-300 group-hover:fill-[#049FD9]">
            <rect x="12" y="10" width="3.5" height="9" rx="1.75" />
            <rect x="21" y="6" width="3.5" height="13" rx="1.75" />
            <rect x="30" y="2" width="3.5" height="18" rx="1.75" />
            <rect x="39" y="6" width="3.5" height="13" rx="1.75" />
            <rect x="48" y="10" width="3.5" height="9" rx="1.75" />
            <rect x="57" y="6" width="3.5" height="13" rx="1.75" />
            <rect x="66" y="2" width="3.5" height="18" rx="1.75" />
            <rect x="75" y="6" width="3.5" height="13" rx="1.75" />
            <rect x="84" y="10" width="3.5" height="9" rx="1.75" />
          </g>
          <text
            x="14"
            y="36.5"
            className="fill-current transition-colors duration-300 group-hover:fill-[#081529]"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
            fontSize="15"
            fontWeight="800"
            letterSpacing="4.8"
          >
            CISCO
          </text>
        </svg>
      );

    case "Logitech":
      return (
        <svg
          viewBox="0 0 108 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <g className="fill-current transition-colors duration-300 group-hover:fill-[#081529]">
            <text
              x="4"
              y="24.5"
              fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
              fontSize="23"
              fontWeight="700"
              letterSpacing="0.4"
            >
              logitech
            </text>
          </g>
          <path
            d="M27.5 29.2C30.5 31.6 35 31.6 38 29.2"
            className="stroke-current transition-colors duration-300 group-hover:stroke-[#00B8FC]"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "APC":
      return (
        <svg
          viewBox="0 0 80 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <g className="fill-current transition-colors duration-300 group-hover:fill-[#E31837]">
            <text
              x="4"
              y="26.5"
              fontFamily="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"
              fontSize="27"
              fontWeight="900"
              fontStyle="italic"
              letterSpacing="1.8"
            >
              APC
            </text>
            <rect x="4" y="30" width="66" height="2.2" rx="1" />
          </g>
        </svg>
      );
  }
}
