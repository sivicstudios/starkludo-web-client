/* eslint-disable @typescript-eslint/no-empty-interface */
import React from 'react'

interface ComponentsProps {
    avatarSrc?: string
    playerWhat?: string
    color?: "red" | "yellow" | "green" | "blue"
}

const AvatarPlayer: React.FC<ComponentsProps> = ({
    avatarSrc = '/game-assets/images/avatar-1.png',
    playerWhat = "Player One",
    color = 'blue'
}) => {
    return (
        <div className={`w-[150px] min-h-[180px] bg-[url('/game-assets/images/game-surface.svg')] bg-cover bg-center bg-no-repeat flex items-center flex-col p-3 h-fit`}>
            <img src={avatarSrc} className='h-[80px]' />
            <p className='uppercase font-normal text-md text-brown-700'>{playerWhat}</p>
            <div className='flex items-center gap-2'>
                <img className='w-6' src="/game-assets/images/dice-1.png" />
                <p className='text-sm text-brown-700'>Your Turn</p>
            </div>
            <div className='flex gap-1'>{new Array(5).fill(0).map((_el, _index) => <img key={_index} className='w-4' src={`/game-assets/images/${color}-tile.svg`} />)}</div>
        </div>
    );
}

export default AvatarPlayer;