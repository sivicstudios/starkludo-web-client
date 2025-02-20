import * as React from "react";

interface InnerBoardProps {
  className: string;
  style?: React.CSSProperties; // Add this line
}
const InnerBoardSvg: React.FC<InnerBoardProps> = ({ className, style }) => (
  <svg
    className={`${className}`}
    style={style}
    width={1083}
    height={767}
    viewBox="0 0 1083 767"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#filter0_d_220_328)">
      <path
        d="M30.1239 109.942L113.721 51.6597L248.259 19.8691L292.669 40.4005V19.8691L365.817 0L610.075 19.8691L684.529 57.6204L689.753 40.4005L947.074 28.4791L1063.33 98.6833V192.068L1009.77 210.613L1037.2 219.885L1079 262.935L1063.33 392.084L1022.83 409.304L1037.2 428.51L1009.77 441.094H1037.2L1079 588.126L1037.2 615.942L1063.33 622.565L1037.2 708.665L978.423 746.416L896.132 727.872L873.927 736.482L636.199 759L610.075 746.416H337.08L276.995 713.963V727.872L146.375 736.482L49.7169 708.665L81.0656 662.304V643.097L64.0851 645.084L30.1239 441.094L73.2284 428.51L94.1276 409.304L39.2673 370.228L30.1239 291.414L49.7169 282.804L4 262.935L30.1239 136.435L61.4727 109.942H30.1239Z"
        fill="#EAD3B3"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_220_328"
        x={0}
        y={0}
        width={1083}
        height={767}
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
          result="effect1_dropShadow_220_328"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_220_328"
          result="shape"
        />
      </filter>
    </defs>
  </svg>
);
export default InnerBoardSvg;
