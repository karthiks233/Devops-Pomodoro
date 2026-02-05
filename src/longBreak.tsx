import { useState, useEffect } from "react";

interface LongBreakProps {
  onComplete: () => void;
}

function LongBreak({ onComplete }: LongBreakProps) {
  const [timer, setTimer] = useState<number>(15*60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <=1){
          clearInterval(interval);
          setIsRunning(false);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const display = (time: number) => {
        let minutes = Math.floor(time / 60) ;
        let remainingSeconds = time % 60 ;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };
  

  return (
    <>
      <h1>Long Break</h1>
      
      <div className="timer-display">{display(timer)}</div>

      <div className="timer-controls">
        <button className="btn-primary" onClick={() => setIsRunning(true)}>
          Start
        </button>
        <button className="btn-secondary" onClick={() => {setIsRunning(false)}}>
          Stop
        </button>
        <button className="btn-secondary" onClick={() => {setIsRunning(false); setTimer(15*60)}}>
          Reset
        </button>
      </div>
    </>
  );
}

export default LongBreak;
