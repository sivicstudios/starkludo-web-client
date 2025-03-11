import React, { createContext, useContext, useEffect, useState, useRef } from "react";

interface SoundContextType {
    volume: number;
    setVolume: (value: number) => void;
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
    const [volume, setVolume] = useState(0.5); // Default volume 50%
    const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        backgroundAudioRef.current = new Audio("/sounds/background.mp3"); // Replace with actual path
        backgroundAudioRef.current.loop = true;
        backgroundAudioRef.current.volume = volume;
    }, []);

    useEffect(() => {
        if (backgroundAudioRef.current) {
            backgroundAudioRef.current.volume = volume;
        }
    }, [volume]);

    const playBackgroundMusic = () => {
        backgroundAudioRef.current?.play().catch((error) => console.error("Error playing background music:", error));
    };

    const pauseBackgroundMusic = () => {
        backgroundAudioRef.current?.pause();
    };

    const playSoundEffect = (src: string) => {
        const soundEffect = new Audio(src);
        soundEffect.volume = volume;
        soundEffect.play();
    };

    return (
        <SoundContext.Provider value={{ volume, setVolume, playBackgroundMusic, pauseBackgroundMusic, playSoundEffect }}>
            {children}
        </SoundContext.Provider>
    );
};
