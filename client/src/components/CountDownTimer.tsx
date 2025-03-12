import React, { useEffect, useState } from "react";

interface CountdownProps {
    duration: number;
    onComplete: () => void;
    className: string;
}

const CountdownTimer: React.FC<CountdownProps> = ({ duration, onComplete, className }) => {
    const [timeLeft, setTimeLeft] = useState<number>(duration);

    useEffect(() => {
        if (timeLeft <= 0) {
            onComplete();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prevTime) => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, onComplete]);

    return <p className={className}>{timeLeft}</p>;
};

export default CountdownTimer;
