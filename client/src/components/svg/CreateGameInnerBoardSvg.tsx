import * as React from "react";
interface CreateGameBoardProps {
  className?: string;
}
const CreateGameInnerBoardSvg: React.FC<CreateGameBoardProps> = ({
  className,
}) => (
  <svg
    width={420}
    height={552}
    viewBox="0 0 420 552"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g filter="url(#filter0_d_34_3429)">
      <path
        d="M14.0122 78.7993L46.051 37.0262L97.6136 14.2408L114.634 28.9564V14.2408L142.668 0L236.282 14.2408L264.817 41.2984L266.819 28.9564L365.439 20.4119L409.993 70.7295V137.661L389.468 150.953L399.981 157.599L416 188.454L409.993 281.019L394.474 293.361L399.981 307.127L389.468 316.147H399.981L416 421.529L399.981 441.466L409.993 446.213L399.981 507.923L377.453 534.981L345.915 521.689L337.405 527.86L246.294 544L236.282 534.981H131.655L108.627 511.721V521.689L58.5662 527.86L21.5213 507.923L33.5358 474.695V460.928L27.0279 462.353L14.0122 316.147L30.5322 307.127L38.5419 293.361L17.5164 265.354L14.0122 208.866L21.5213 202.695L4 188.454L14.0122 97.7871L26.0267 78.7993H14.0122Z"
        fill="#EAD3B3"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_34_3429"
        x={0}
        y={0}
        width={420}
        height={552}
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
          result="effect1_dropShadow_34_3429"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_34_3429"
          result="shape"
        />
      </filter>
    </defs>
  </svg>
);
export default CreateGameInnerBoardSvg;
