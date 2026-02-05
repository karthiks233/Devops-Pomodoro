import { useState, useEffect } from "react";


interface PomodoroProps {
  onComplete: () => void;
  completedSessions: number;
}

function Pomodoro({ onComplete, completedSessions }: PomodoroProps) {
  const [timer, setTimer] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onComplete]);

  const display = (time: number) => {
    let minutes = Math.floor(time / 60);
    let remainingSeconds = time % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <h1>Pomodoro Timer</h1>

      <div className="timer-display">{display(timer)}</div>

      <div className="timer-controls">
        <button className="btn-primary" onClick={() => setIsRunning(true)}>
          Start
        </button>
        <button className="btn-secondary" onClick={() => { setIsRunning(false) }}>
          Stop
        </button>
        <button className="btn-secondary" onClick={() => { setIsRunning(false); setTimer(25 * 60) }}>
          Reset
        </button>
      </div>
      <div>
        <h3 style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>
          Total work sessions: <span style={{ color: 'var(--accent-primary)' }}>{completedSessions}</span>
        </h3>
      </div>
    </>
  );
}

export default Pomodoro;
