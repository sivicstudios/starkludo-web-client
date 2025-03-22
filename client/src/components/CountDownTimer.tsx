import React, { useEffect, useState } from "react";

interface CountdownProps {
    duration: number;
    onComplete: () => void;
    className: string;
    count: boolean; // Trigger countdown
}

const CountdownTimer: React.FC<CountdownProps> = ({ duration, onComplete, className, count }) => {
    const [timeLeft, setTimeLeft] = useState<number>(duration);

    useEffect(() => {
        if (!count || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prevTime) => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    onComplete();
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [count, timeLeft, onComplete]);

    useEffect(() => {
        if (count) setTimeLeft(duration); // Reset timer when `start` becomes true
    }, [count, duration]);

    return <p className={className}>{timeLeft}</p>;
};

export default CountdownTimer;
