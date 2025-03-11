import React from 'react';
import AvatarPlayer from './PlayerAvatar';
import LudoBoard from './LudoBoard/Ludo.beta';

const Ludo = () => {
    return (
        <div className='w-screen h-screen flex justify-center items-center'>
            <div className='flex h-fit items-center mx-auto gap-2 relative'>
                <div className='flex h-[500px] flex-col justify-between'>
                    <AvatarPlayer color='green' playerWhat='Player One' />
                    <AvatarPlayer avatarSrc='/game-assets/images/avatar-3.png' playerWhat='Player Three' color='red' />
                </div>
                <div>
                    <div className='w-full flex justify-center relative'>
                        <img src="/game-assets/images/pause-wood.svg" className="bottom-2 absolute" alt='Pause Button' />
                        <div className={`bg-[url('/game-assets/images/timer-wooden-bg.svg')] bg-center bg-no-repeat flex justify-center z-50 items-center text-brown-700 font-bold min-w-[100px] h-[20px] p-4 bg-cover absolute uppercase`}>59 sec</div>
                    </div>
                    <div className={`bg-[url('/game-assets/images/ludo-board-wood.png')] z-10 bg-no-repeat bg-center w-fit h-fit p-5 bg-cover`}>
                        <LudoBoard />
                    </div>
                </div>
                <div className='flex h-[500px] flex-col justify-between'>
                    <AvatarPlayer avatarSrc='/game-assets/images/avatar-2.png' playerWhat='Player Two' color='blue' />
                    <AvatarPlayer avatarSrc='/game-assets/images/avatar-4.png' playerWhat='Player Four' color='yellow' />
                </div>
            </div>
        </div>
    );
};

export default Ludo;