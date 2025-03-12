/* eslint-disable @typescript-eslint/no-empty-interface */
import React from 'react'
import CreateGameBoard from './CreateGameBoard';
import NumberBadge from './NumberBadge';
import { useGameState } from '../context/game-context';
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import Piece from './Piece';
import blue from "../assets/images/blue-piece.svg";
import yellow from "../assets/images/yellow-piece.svg";
import red from "../assets/images/red-piece.svg";
import green from "../assets/images/green-piece.svg";

interface ComponentsProps { }

const QuickMatchScreen: React.FC<ComponentsProps> = () => {
    const { setGameOptions, options } = useGameState();
    return (
        <CreateGameBoard>
            <div className=" w-full h-screen m-auto flex flex-col justify-center items-center">
                <p className="text-[#854d15] mb-4 text-[16px] text-center whitespace-nowrap font-bold">
                    NUMBER OF CPUS
                </p>
                <div className="flex cursor-pointer space-x-1 justify-center pb-8 mb-6 items-center">
                    <div onClick={() => {
                        setGameOptions({ playersLength: 2 })
                    }} className={`p ${options.playersLength == 2 ? 'border border-solid border-brown-600 rounded' : ''}`} >
                        <NumberBadge image={two} number={2} />
                    </div>
                    <div onClick={() => {
                        setGameOptions({ playersLength: 3 })
                    }} className={`p ${options.playersLength == 3 ? 'border border-solid border-brown-600 rounded' : ''}`}>
                        <NumberBadge image={three} number={3} />
                    </div>
                    <div onClick={() => {
                        setGameOptions({ playersLength: 4 })
                    }} className={`p ${options.playersLength == 4 ? 'border border-solid border-brown-600 rounded' : ''}`}>
                        <NumberBadge image={four} number={4} />
                    </div>
                </div>
                <p className="text-[#854d15] mb-4 text-[16px] text-center whitespace-nowrap font-bold">
                    SELECT PIECE
                </p>
                <div className="mx-20 flex justify-center mb-6 cursor-pointer items-center">
                    <div onClick={() => {
                        setGameOptions({ playerColor: "blue" })
                    }} className={`p ${options.playerColor == "blue" ? 'border border-solid border-brown-600 rounded' : ''}`} >
                        <Piece image={blue} className="w-[35px] h-[35px]" />
                    </div>
                    <div onClick={() => {
                        setGameOptions({ playerColor: "red" })
                    }} className={`p ${options.playerColor == "red" ? 'border border-solid border-brown-600 rounded' : ''}`} >
                        <Piece image={red} className="w-[35px] h-[35px]" />
                    </div>
                    <div onClick={() => {
                        setGameOptions({ playerColor: "yellow" })
                    }} className={`p ${options.playerColor == "yellow" ? 'border border-solid border-brown-600 rounded' : ''}`} >
                        <Piece image={yellow} className="w-[35px] h-[35px]" />
                    </div>
                    <div onClick={() => {
                        setGameOptions({ playerColor: "green" })
                    }} className={`p ${options.playerColor == "green" ? 'border border-solid border-brown-600 rounded' : ''}`} >
                        <Piece image={green} className="w-[35px] h-[35px]" />
                    </div>
                </div>
            </div>
        </CreateGameBoard>
    );
}

export default QuickMatchScreen;