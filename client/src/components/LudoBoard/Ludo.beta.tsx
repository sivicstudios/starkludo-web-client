/* eslint-disable no-undef */
/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { ReactElement, useEffect, useRef, useState } from "react";
import { HOME_POSITIONS, MOCK_POSITIONS } from "./constants";
import type { BoardState, CurrentPosition } from "./types";
import Dice from 'react-dice-roll';
import { createPortal } from "react-dom";
import { useSound } from "../../context/sound-context";

export default function LudoBoard() {
  const { playSoundEffect } = useSound();
  const [showCoordinates] = useState(true);
  const [diceState, setDiceState] = useState(1);
  const [tappedPiece, setTappedPiece] = useState<string>("");
  const [cells, setCells] = useState<ReactElement[] | undefined>()
  const [boardState, setBoardState] = useState<BoardState>({
    pieces: [...MOCK_POSITIONS],
  });

  const dice = useRef<{ rollDice: (value?: number) => void } | null>(null);

  const renderPiece = (piece: CurrentPosition) => {
    return piece?.type == "home" ? (
      <img
        src={`/game-assets/images/${[piece.color]}-tile.svg`}
        onClick={() => playSoundEffect('/game-assets/audio/seed_click_sound.wav')}
        key={piece.id}
        id={piece.id}
        className={`absolute w-4 h-4 rounded-full ${piece.color} transform cursor-pointer -translate-x-1/2 -translate-y-1/2 shadow-md transition-all animate-[flicker_1.5s_infinite] duration-300`}
        style={{
          display: showCoordinates ? "none":"block",
          left: `${getPositionX(piece)}%`,
          top: `${getPositionY(piece)}%`,
        }}
      />
    ) : (
      <img
        src={`/game-assets/images/${[piece.color]}-tile.svg`}
        onClick={() => playSoundEffect('/game-assets/audio/seed_click_sound.wav')}
        key={piece.id}
        id={piece.id}
          style={{ display: showCoordinates ? "none" : "block" }}
        className={`w-[13px] cursor-pointer animate-[flicker_1.5s_infinite] h-[13px] ${piece.color} shadow-md`}
      />
    );
  };

  const getPositionX = (piece: CurrentPosition) => {
    // @ts-ignore
    return (piece?.position.x ?? 1) * 10;
  };

  const getPositionY = (piece: CurrentPosition) => {
    // @ts-ignore
    return (piece?.position.y ?? 1) * 10;
  };

  const triggerDices = () => {
    dice.current?.rollDice()
  };

  const parentRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    MOCK_POSITIONS.forEach(({ childId, parentId, type }) => {
      if (type !== "home") {
        const parentElement = parentRefs.current[parentId as string]; // Get the parent element by ID
        if (parentElement) {
          const newChild = document.getElementById(childId as string);
          // @ts-ignore
          parentElement.appendChild(newChild);
        }
      }
    });
  }, []);

  return (
    <>
      <div className="w-fit relative h-fit">
        {/* Dice */}
        <button onClick={triggerDices} className="absolute top-[46%] flex gap-[2px] left-[45.8%] z-50">
          <Dice ref={dice} sound="/game-assets/audio/shaking-dice.mp3" onRoll={(value) => {
            setDiceState(value);
          }} size={40} />
        </button>
        {/* Top */}
        <div
          className={`flex left-[37.45%] top-[6.3%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id='1'
            ref={(el) => (parentRefs.current['1'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">1</span></div>
          <div
            id="44"
            ref={(el) => (parentRefs.current['44'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">44</span></div>
          <div
            id="43"
            ref={(el) => (parentRefs.current['43'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">43</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[12.6%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="2"
            ref={(el) => (parentRefs.current['2'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">2</span></div>
          <div
            id="B1"
            ref={(el) => (parentRefs.current['B1'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">B1</span></div>
          <div
            id="42"
            ref={(el) => (parentRefs.current['42'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">42</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[18.9%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="3"
            ref={(el) => (parentRefs.current['3'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">3</span></div>
          <div
            id="B2"
            ref={(el) => (parentRefs.current['B2'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">B2</span></div>
          <div
            id="41"
            ref={(el) => (parentRefs.current['41'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">41</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[25.2%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="4"
            ref={(el) => (parentRefs.current['4'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">4</span></div>
          <div
            id="B3"
            ref={(el) => (parentRefs.current['B3'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">B3</span></div>
          <div
            id="40"
            ref={(el) => (parentRefs.current['40'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">40</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[31.5%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="5"
            ref={(el) => (parentRefs.current['5'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">5</span></div>
          <div
            id="B4"
            ref={(el) => (parentRefs.current['B4'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">B4</span></div>
          <div
            id="39"
            ref={(el) => (parentRefs.current['39'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">39</span></div>
        </div>

        {/* Bottom */}
        <div
          className={`flex left-[37.45%] top-[62.55%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="17"
            ref={(el) => (parentRefs.current['17'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">17</span></div>
          <div
            id="R4"
            ref={(el) => (parentRefs.current['R4'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">R4</span></div>
          <div
            id="27"
            ref={(el) => (parentRefs.current['27'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">27</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[68.8%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="18"
            ref={(el) => (parentRefs.current['18'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">18</span></div>
          <div
            id="R3"
            ref={(el) => (parentRefs.current['R3'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">R3</span></div>
          <div
            id="26"
            ref={(el) => (parentRefs.current['26'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">26</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[75%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="19"
            ref={(el) => (parentRefs.current['19'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">19</span></div>
          <div
            id="R2"
            ref={(el) => (parentRefs.current['R2'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">R2</span></div>
          <div
            id="25"
            ref={(el) => (parentRefs.current['25'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">25</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[81.2%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="20"
            ref={(el) => (parentRefs.current['20'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">20</span></div>
          <div
            id="R1"
            ref={(el) => (parentRefs.current['R1'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">R1</span></div>
          <div
            id="24"
            ref={(el) => (parentRefs.current['24'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">24</span></div>
        </div>

        <div
          className={`flex left-[37.45%] top-[87.4%] absolute w-[25%] z-50 h-[6.1%]`}
        >
          <div
            id="21"
            ref={(el) => (parentRefs.current['21'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">21</span></div>
          <div
            id="22"
            ref={(el) => (parentRefs.current['22'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">22</span></div>
          <div
            id="23"
            ref={(el) => (parentRefs.current['23'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">23</span></div>
        </div>

        {/* Left */}
        <div
          className={`flex left-[6.0%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="10"
            ref={(el) => (parentRefs.current['10'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">10</span></div>
          <div
            id="11"
            ref={(el) => (parentRefs.current['11'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">11</span></div>
          <div
            id="12"
            ref={(el) => (parentRefs.current['12'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">12</span></div>
        </div>
        <div
          className={`flex left-[12.4%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="9"
            ref={(el) => (parentRefs.current['9'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">9</span></div>
          <div
            id="G1"
            ref={(el) => (parentRefs.current['G1'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">G1</span></div>
          <div
            id="13"
            ref={(el) => (parentRefs.current['13'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">13</span></div>
        </div>
        <div
          className={`flex left-[18.8%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="8"
            ref={(el) => (parentRefs.current['8'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">8</span></div>
          <div
            id="G2"
            ref={(el) => (parentRefs.current['G2'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">G2</span></div>
          <div
            id="14"
            ref={(el) => (parentRefs.current['14'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">14</span></div>
        </div>
        <div
          className={`flex left-[25%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="7"
            ref={(el) => (parentRefs.current['7'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">7</span></div>
          <div
            id="G3"
            ref={(el) => (parentRefs.current['G3'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">G3</span></div>
          <div
            id="15"
            ref={(el) => (parentRefs.current['15'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">15</span></div>
        </div>
        <div
          className={`flex left-[31%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="6"
            ref={(el) => (parentRefs.current['6'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">6</span></div>
          <div
            id="G4"
            ref={(el) => (parentRefs.current['G4'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">G4</span></div>
          <div
            id="16"
            ref={(el) => (parentRefs.current['16'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">16</span></div>
        </div>
        {/* Right */}
        <div
          className={`flex right-[6.0%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="34"
            ref={(el) => (parentRefs.current['34'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">34</span></div>
          <div
            id="33"
            ref={(el) => (parentRefs.current['33'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">33</span></div>
          <div
            id="32"
            ref={(el) => (parentRefs.current['32'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">32</span></div>
        </div>
        <div
          className={`flex right-[12.2%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="35"
            ref={(el) => (parentRefs.current['35'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">35</span></div>
          <div
            id="Y1"
            ref={(el) => (parentRefs.current['Y1'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">Y1</span></div>
          <div
            id="31"
            ref={(el) => (parentRefs.current['31'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">31</span></div>
        </div>
        <div
          className={`flex right-[18.5%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="36"
            ref={(el) => (parentRefs.current['36'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">36</span></div>
          <div
            id="Y2"
            ref={(el) => (parentRefs.current['Y2'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">Y2</span></div>
          <div
            id="30"
            ref={(el) => (parentRefs.current['30'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">30</span></div>
        </div>
        <div
          className={`flex right-[24.9%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="37"
            ref={(el) => (parentRefs.current['37'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">37</span></div>
          <div
            id="Y3"
            ref={(el) => (parentRefs.current['Y3'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">Y3</span></div>
          <div
            id="29"
            ref={(el) => (parentRefs.current['29'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">29</span></div>
        </div>
        <div
          className={`flex right-[31.3%] flex-col top-[37.5%] absolute w-[6.1%] z-50 h-[25%]`}
        >
          <div
            id="38"
            ref={(el) => (parentRefs.current['38'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">38</span></div>
          <div
            id="Y4"
            ref={(el) => (parentRefs.current['Y4'] = el)}
            style={{ flex: 2, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">Y4</span></div>
          <div
            id="28"
            ref={(el) => (parentRefs.current['28'] = el)}
            style={{ flex: 1, border: showCoordinates ? "solid red 1px" : "none" }}
            className="w-full relative flex justify-center items-center flex-wrap gap-[1px] h-full"
          ><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">28</span></div>
        </div>

        {/* Right Finality */}
        <div id="Y5" ref={(el) => (parentRefs.current['Y5'] = el)} style={{ border: showCoordinates ? "solid red 1px" : "none" }} className="h-[12.5%] w-[6.1%] top-[43.6%] absolute right-[37.6%]"><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">Y5</span></div>
        {/* Left Finality */}
        <div id="G5" ref={(el) => (parentRefs.current['G5'] = el)} style={{ border: showCoordinates ? "solid red 1px" : "none" }} className="h-[12.5%] w-[6.1%] top-[43.6%] absolute left-[37.6%] border-solid border-red-700 border"><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">G5</span></div>
        {/* Top Finality */}
        <div id="B5" ref={(el) => (parentRefs.current['B5'] = el)} style={{ border: showCoordinates ? "solid red 1px" : "none" }} className="h-[6.1%] w-[12.5%] top-[37.5%] absolute left-[43.55%] border-solid border-red-700 border"><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">B5</span></div>
        {/* Bottom Finality */}
        <div id="R5" ref={(el) => (parentRefs.current['R5'] = el)} style={{ border: showCoordinates ? "solid red 1px" : "none" }} className="h-[6.1%] w-[12.5%] top-[56.45%] absolute left-[43.55%] border-solid border-red-700 border"><span style={{ display: showCoordinates ? "flex" : "none" }} className="uppercase">R5</span></div>
        <img
          className="w-[500px] h-[500px] z-30"
          src="/game-assets/images/ludo-board-1.png" />
        {boardState.pieces.map((piece) => renderPiece(piece))}
      </div>
    </>
  );
}
