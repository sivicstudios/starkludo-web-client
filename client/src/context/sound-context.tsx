import React, { createContext, useContext, useEffect, useState, useRef } from "react";

interface SoundContextType {
    musicVolume: number;
    setMusicVolume: (value: number) => void;
    sfxVolume: number;
    setSfxVolume: (value: number) => void;
    playBackgroundMusic: () => void;
    pauseBackgroundMusic: () => void;
    playSoundEffect: (src: string) => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const useSound = () => {
    const context = useContext(SoundContext);
    if (!context) {  
        throw new Error("useSound must be used within a SoundProvider");
    }
    return context;
};

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [musicVolume, setMusicVolumeState] = useState(0.5); // temp state init
    const [sfxVolume, setSfxVolumeState] = useState(1.0);
    const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);

    // Load initial volume settings from localStorage
    useEffect(() => {
        const savedMusicVolume = localStorage.getItem("musicVolume");
        const savedSfxVolume = localStorage.getItem("sfxVolume");

        if (savedMusicVolume) setMusicVolumeState(parseFloat(savedMusicVolume));
        if (savedSfxVolume) setSfxVolumeState(parseFloat(savedSfxVolume));
    }, []);

    // Initialize background audio
    useEffect(() => {
        backgroundAudioRef.current = new Audio("/game-assets/audio/bg-sound.wav");
        backgroundAudioRef.current.loop = true;
        backgroundAudioRef.current.volume = musicVolume;
    }, [musicVolume]);

    // Sync music volume with audio and localStorage
    useEffect(() => {
        if (backgroundAudioRef.current) {
            backgroundAudioRef.current.volume = musicVolume;
        }
        localStorage.setItem("musicVolume", musicVolume.toString());
    }, [musicVolume]);

    // Sync sfx volume to localStorage
    useEffect(() => {
        localStorage.setItem("sfxVolume", sfxVolume.toString());
    }, [sfxVolume]);

    const setMusicVolume = (value: number) => {
        setMusicVolumeState(value);
    };

    const setSfxVolume = (value: number) => {
        setSfxVolumeState(value);
    };

    const playBackgroundMusic = () => {
        backgroundAudioRef.current?.play().catch((error) => console.error("Error playing background music:", error));
    };

    const pauseBackgroundMusic = () => {
        backgroundAudioRef.current?.pause();
    };

    const playSoundEffect = (src: string) => {
        const soundEffect = new Audio(src);
        soundEffect.volume = sfxVolume;
        soundEffect.play();
    };

    return (
        <SoundContext.Provider
            value={{
                musicVolume,
                setMusicVolume,
                sfxVolume,
                setSfxVolume,
                playBackgroundMusic,
                pauseBackgroundMusic,
                playSoundEffect
            }}
        >
            {children}
        </SoundContext.Provider>
    );
};

