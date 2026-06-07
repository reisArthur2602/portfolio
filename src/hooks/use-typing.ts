import { useEffect, useState } from 'react';

export const useTyping = (text: string, startDelay = 1000, speed = 48) => {
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        const start = setTimeout(() => {
            let i = 0;
            const tick = setInterval(() => {
                i++;
                setDisplayed(text.slice(0, i));
                if (i >= text.length) {
                    clearInterval(tick);
                    setDone(true);
                }
            }, speed);
            return () => clearInterval(tick);
        }, startDelay);
        return () => clearTimeout(start);
    }, [text, startDelay, speed]);

    return { displayed, done };
};
