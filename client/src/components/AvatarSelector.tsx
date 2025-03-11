// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client"

// import { useState } from 'react'
// import { OptionSelector } from './OptionSelector'

// const AVATARS = [
//   { id: 'explorer', src: '/game-assets/images/avatar-1.png' },
//   { id: 'professional', src: '/game-assets/images/avatar-2.png' },
//   { id: 'casual', src: '/game-assets/images/avatar-3.png' },
//   { id: 'cute', src: '/game-assets/images/avatar-4.png' },
// ] as const

// interface AvatarSelectorProps {
//   onSelect?: (avatarId: string) => void
//   onClose: any
// }

// export function AvatarSelector({ onSelect, onClose }: AvatarSelectorProps) {
//   const [selected, setSelected] = useState<string>('')

//   const handleSelect = (avatarId: string) => {
//     setSelected(avatarId)
//     onSelect?.(avatarId)
//   }

//   return (
//     <OptionSelector onClose={onClose} title="Choose An Avatar To Play With">
//       <div className="flex justify-center gap-8">
//         {AVATARS.map((avatar) => (
//           <button
//             key={avatar.id}
//             onClick={() => handleSelect(avatar.id)}
//             className={`relative transition-transform ${selected === avatar.id
//               ? 'ring-4 ring-[#8B4513] ring-opacity-50 rounded-lg'
//               : 'hover:scale-110'
//               }`}
//           >
//             <img
//               src={avatar.src}
//               alt={`${avatar.id} avatar`}
//               width={100}
//               height={100}
//               className="rounded-lg"
//             />
//           </button>
//         ))}
//       </div>
//     </OptionSelector>
//   )
// }
import React from "react";
import Board from "./Board";
import LightButton from "./LightButton";
import BrownButton from "./BrownButton";
import divider from "../assets/images/divider.svg";
import { useState } from "react";
import Avatar from "./Avatar";

const avatars = [
  { id: 1, src: "/game-assets/images/avatar-1.png" },
  { id: 2, src: "/game-assets/images/avatar-2.png" },
  { id: 3, src: "/game-assets/images/avatar-3.png" },
  { id: 4, src: "/game-assets/images/avatar-4.png" },
];
const AvatarSelector = () => {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  return (
    <Board
      boardClassName="max-w-[850px] max-h-[550px] h-auto "
      innerBoardClassName="w-[900px] max-w-[700px] max-h-[600px] h-auto"
      className="absolute inset-0 flex justify-center items-center h-screen"
    >
      <div className="h-screen flex flex-col justify-center">
        <h1 className="text-[#854d15] text-[24px] font-normal ">YOUR AVATAR</h1>
        <div className="flex gap-4 justify-center px-20 items-center">
          <div className=" flex flex-col gap-5">
            <BrownButton text="Adventure" className=" " />
            <LightButton text="City" />
            <LightButton text="Neon" />
            <LightButton text="Modern" />
          </div>
          <div>
            <img src={divider} alt="" className="h-[300px] mt-6" />
          </div>
          <div className="flex-1 justify-center mt-10 ml-10 items-center m-auto">
            <div className="grid grid-cols-2 gap-14 place-items-center">
              {avatars.map((avatar) => (
                <Avatar
                  key={avatar.id}
                  src={avatar.src}
                  isSelected={avatar.id === selectedId}
                  onClick={() => setSelectedId(avatar.id)}
                />
              ))}
            </div>
            <LightButton text="Select Avatar" className="mt-10 m-auto" />
          </div>
        </div>
      </div>
    </Board>
  );
};

export default AvatarSelector;
