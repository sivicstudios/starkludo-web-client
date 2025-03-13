import Board from "./Board";
import LightButton from "./LightButton";
import divider from "../assets/images/divider.svg";
import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { toast } from "react-toastify";

const avatars = [
  { id: 1, src: "/game-assets/images/avatar-1.png" },
  { id: 2, src: "/game-assets/images/avatar-2.png" },
  { id: 3, src: "/game-assets/images/avatar-3.png" },
  { id: 4, src: "/game-assets/images/avatar-4.png" },
];
const AvatarSelector = () => {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [avatarType, setAvatarType] = useState<"city" | "neon" | "adventure" | "modern">("adventure");

  useEffect(() => {
    if (avatarType !== "adventure") {
      toast.info("Coming soon!")
    }
  }, [avatarType]);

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
            <LightButton
              text={"Adventure"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${avatarType ==
                  "adventure" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setAvatarType("adventure")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${avatarType ==
                "adventure" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"City"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${avatarType ==
                  "city" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setAvatarType("city")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${avatarType ==
                "city" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Neon"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${avatarType ==
                  "neon" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setAvatarType("neon")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${avatarType ==
                "neon" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Modern"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${avatarType ==
                  "modern" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setAvatarType("modern")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${avatarType ==
                "modern" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
          </div>
          <div>
            <img src={divider} alt="" className="h-[300px] mt-6" />
          </div>
          <div className="flex-1 justify-center mt-10 ml-10 items-center m-auto">
            <div className="grid grid-cols-2 gap-14 place-items-center mb-2">
              {avatars.map((avatar) => (
                <Avatar
                  key={avatar.id}
                  src={avatar.src}
                  isSelected={avatar.id === selectedId}
                  onClick={() => setSelectedId(avatar.id)}
                />
              ))}
            </div>
            <LightButton
              text="Select Avatar"
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover", // Ensure the background covers the button
                backgroundImage: `url("/game-assets/images/lightbutton-active.svg")`,
              }}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all text-white"
                }`}
            />
          </div>
        </div>
      </div>
    </Board>
  );
};

export default AvatarSelector;
