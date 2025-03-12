/* eslint-disable @typescript-eslint/no-empty-interface */
import React from 'react'
import CreateGameBoard from './CreateGameBoard';
import { useGameState } from '../context/game-context';
import CountdownTimer from './CountDownTimer';
import { useNavigate } from 'react-router-dom';

interface GameStartCountDownProps { }

const GameStartCountDown: React.FC<GameStartCountDownProps> = () => {
    const navigate = useNavigate();
    const range = (n: number) => [...Array(n).keys()];
    const { options } = useGameState();
    let colors = [...options.selectedColor].filter((item) => item !== options.playerColor);
    colors = [...colors, options.playerColor];
    const numAlpha = { "0": "ONE", "1": "TWO", "2": "THREE" } as const;
    type AlphaKey = keyof typeof numAlpha;
    return (
        <CreateGameBoard button={false}>
            <div className=" w-full h-fit m-auto flex flex-col justify-center items-center">
                <p className="text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold">
                    PLAYER LIST
                </p>
                <img className="my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                {
                    range(options.playersLength).map((_item, index, arr) => {
                        if (!options.multiplayer) {
                            colors.splice(0, colors.length - options.playersLength)
                            console.log(colors, "Colors");
                            return (<div className='flex justify-between w-[80%]'>
                                <p className="text-[#854d15] mb-2 text-[16px] whitespace-nowrap font-bold">
                                    {arr.length == index + 1 ? "YOU" : `PLAYER ${numAlpha[String(index) as AlphaKey]}`}
                                </p>
                                <img src={`/game-assets/images/${colors[index]}-tile.svg`} alt="tile" />
                            </div>)
                        } else {
                            return (<div className='flex justify-between w-[80%]'>
                                <p className="text-[#854d15] mb-2 text-[16px] whitespace-nowrap font-bold">
                                    {arr.length == index + 1 ? "YOU" : `PLAYER ${numAlpha[String(index) as AlphaKey]}`}
                                </p>
                                <img src={`/game-assets/images/${colors[index]}-tile.svg`} alt="tile" />
                            </div>)
                        }
                    })
                }
                <img className=" my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                <p className='text-[#854d15] mb-2 text-[16px] text-center whitespace-nowrap font-bold uppercase'>
                Game will start in
                </p>
                <CountdownTimer className='text-[#854d15] text-[50px] text-center whitespace-nowrap font-extrabold uppercase' onComplete={() => navigate('/wegame')} duration={10}  />
            </div>
        </CreateGameBoard>
    );
}

export default GameStartCountDown;