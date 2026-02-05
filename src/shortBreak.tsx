import { useState, useEffect } from "react";

interface ShortBreakProps {
  onComplete: () => void;
}

function ShortBreak({ onComplete }: ShortBreakProps) {
  const [timer, setTimer] = useState<number>(5*60);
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
      <h1>Short Break</h1>
      
      <div className="timer-display">{display(timer)}</div>

      <div className="timer-controls">
        <button className="btn-primary" onClick={() => setIsRunning(true)}>
          Start
        </button>
        <button className="btn-secondary" onClick={() => {setIsRunning(false)}}>
          Stop
        </button>
        <button className="btn-secondary" onClick={() => {setIsRunning(false); setTimer(5*60)}}>
          Reset
        </button>
      </div>
    </>
  );
}

export default ShortBreak;
