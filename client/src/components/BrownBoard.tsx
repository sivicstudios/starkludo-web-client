import React from "react";
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from "react-toastify";

interface CodeSnippetProps {
  text: string;
  className?: string;
  children?: string;
}

const BrownBoard: React.FC<CodeSnippetProps> = ({ text }) => {

  return (
    <div className={`relative w-[280px] p-4 px-10 gap-2 h-12 bg-[url('/game-assets/images/button_box_two.svg')] bg-center bg-no-repeat bg-contain flex items-center justify-center`}>
      <span className="text-[#EAD3B3] font-bold text-[24px] flex items-center space-x-2">
        {text}
      </span>
      <CopyToClipboard text={text}
        onCopy={() => toast.success("Copied to clipboard!")}>
        <img className="w-6 h-6 cursor-pointer" src="/game-assets/images/copy.svg" alt="copy" />
      </CopyToClipboard>
    </div>
  );
};

export default BrownBoard;
