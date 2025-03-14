import React from 'react'
import stick from '../assets/images/sign-post-stick-connect-wallet.png'
import wood from '../assets/images/sign-post-connect-wallet-wood.png'
import ButtonBrownWood from './svg/ButtonBrownWood'

interface ConnectWalletSignPostProps {
    className?: string
    onClick?: () => void
}

const ConnectWalletSignPost: React.FC<ConnectWalletSignPostProps> = ({
    className,
    onClick
}) => {
        return (
            <div className={`${className} w-fit flex justify-center`}>
                <div className='relative bottom-[100px] right-36 flex justify-center'>
                <img src={stick} className='absolute h-[224px]' />
                    <div className={`bg-[url('/game-assets/images/sign-post-connect-wallet-wood.png')] transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 top-10 relative bg-center items-center justify-center flex bg-cover bg-no-repeat min-w-[280px] min-h-[115px] w-fit h-fit`} onClick={onClick}>
                    <div className='absolute z-1'><ButtonBrownWood /></div>
                        <div className='text-[#EAD3B3] uppercase absolute z-2 font-normal'><p className='relative bottom-1'>Connect wallet</p></div>
                </div>
                </div>
            </div>
        );
}

export default ConnectWalletSignPost;