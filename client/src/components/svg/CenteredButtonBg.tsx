import * as React from "react";
const CenteredButtonBg = () => (
  <svg
    width={260}
    height={72}
    viewBox="0 0 357 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#filter0_d_99_63)">
      <path
        d="M7 34L13 3.5H58.5L106.5 8.5L152 1.5L173 3.5V0.5L177 1.5V0.5L200 7L236.5 1.5L245 10.5L246.5 7L249.5 8.5H255L259.5 3.5L344.5 0L352.5 12L350 38.5L346.5 39.5L350.5 68L338 77.5L334.5 75.5V84L300.5 85.5L267 86.5L259.5 84L255 85.5V82.5L218 86.5H185L177 85.5L160 91.5L106.5 89L104 86.5L68 91.5L65.5 88H61.5L58.5 86.5L55.5 90.5L53 86.5L51 90.5L15 86.5L4 74L9.5 71L4 44.5L13 36L7 34Z"
        fill="#EAD3B3"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_99_63"
        x={0}
        y={0}
        width={356.5}
        height={99.5}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dy={4} />
        <feGaussianBlur stdDeviation={2} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_99_63"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_99_63"
          result="shape"
        />
      </filter>
    </defs>
  </svg>
);
export default CenteredButtonBg;
