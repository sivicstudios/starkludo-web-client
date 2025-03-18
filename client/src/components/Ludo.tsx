import AvatarPlayer from './PlayerAvatar';
import LudoBoard from './LudoBoard/Ludo.beta';
import { useModal } from '../context/modal-context';
import close from '../assets/images/Close.svg';
import { useNavigate } from 'react-router-dom';

const Ludo = () => {
    const { showModal, hideModal } = useModal();
    const navigate = useNavigate();
    return (
        <div className='w-screen h-screen flex justify-center items-center'>
            <div className='flex h-fit items-center mx-auto gap-2 relative'>
                <div className='flex h-[500px] flex-col justify-between'>
                    <AvatarPlayer color='green' playerWhat='Player One' />
                    <AvatarPlayer avatarSrc='/game-assets/images/avatar-3.png' playerWhat='Player Three' color='red' />
                </div>
                <div>
                    <div className='w-full flex justify-center relative'>
                        <img src="/game-assets/images/pause-wood.svg" className="bottom-2 cursor-pointer absolute" onClick={() => showModal(
                            <div className='inset-0 bg-gray-900/50 backdrop-blur-md flex justify-center items-center w-screen h-screen'>
                                <div className='w-[500px] p-5 flex flex-col justify-center items-center h-fit bg-cover bg-[url("/game-assets/images/paper-surface-modal.png")] bg-center bg-no-repeat relative'>
                                    <img onClick={hideModal} src={close} alt="close" className='absolute top-0 right-0 cursor-pointer' />
                                    <p className="text-[#854d15] mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        PAUSE MENU
                                    </p>
                                    <img className="w-[80%] my-2 mb-10" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                    <p onClick={hideModal} className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] cursor-pointer mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        RESUME GAME
                                    </p>
                                    <img className="w-[60%] my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                    <p onClick={() => navigate("/help")} className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] cursor-pointer mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        RULES & INSTRUCTIONS
                                    </p>
                                    <img className="w-[60%] my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                    <p onClick={() => navigate("/toolbox")} className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] cursor-pointer mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        TOOLBOX
                                    </p>
                                    <img className="w-[60%] my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                    <p onClick={() => navigate("/settings")} className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] cursor-pointer mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        SETTINGS
                                    </p>
                                    <img className="w-[60%] my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                    <p onClick={() => navigate("/thestart")} className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] cursor-pointer mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        EXIT TO MAIN MENU
                                    </p>
                                    <img className="w-[60%] my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                    <a href='https://t.me/+hnjQooODZOA2M2Rk' target='_blank' className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] cursor-pointer no-underline mb-2 text-[16px] text-center whitespace-nowrap font-bold">
                                        REPORT AN ISSUE
                                    </a>
                                    <img className="w-[60%] my-2" src="/game-assets/images/squiggly-border.svg" alt="border" />
                                </div>
                            </div>
                        )} alt='Pause Button' />
                        {/* <div className={`bg-[url('/game-assets/images/timer-wooden-bg.svg')] bg-center bg-no-repeat flex justify-center z-50 items-center text-brown-700 font-bold min-w-[100px] h-[20px] p-4 bg-cover absolute uppercase`}>59 sec</div> */}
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