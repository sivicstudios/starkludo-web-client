import React, { Children } from "react";
import backgroundImage from "../assets/images/button_box_two.svg";
// import { ClipboardIcon } from "@heroicons/react/outline";

interface CodeSnippetProps {
  text: string;
  className?: string;
  children?: string;
}

const BrownBoard: React.FC<CodeSnippetProps> = ({ text, children }) => {
  // const copyToClipboard = () => {
  //   navigator.clipboard.writeText(text);
  // };

  return (
    <div className={`relative w-full  flex items-center justify-center`}>
      <img
        src={backgroundImage}
        alt="Code snippet background"
        className="h-full max-w-[180px]"
      />
      <span className="absolute text-[#EAD3B3] font-bold text-[24px] flex items-center space-x-2">
        {text}
        {/* <ClipboardIcon
          className="w-5 h-5 cursor-pointer"
          onClick={copyToClipboard}
        /> */}
      </span>
      {children}
    </div>
  );
};

export default BrownBoard;
