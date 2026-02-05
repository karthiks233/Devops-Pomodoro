import { useState } from "react";
import Pomodoro from "./Pomodoro";
import ShortBreak from "./shortBreak";
import LongBreak from "./longBreak";

function App() {
  const [activeComponent, setActiveComponent] = useState<string>("pomodoro");

  const [pomodoroCount, setPomodoroCount] = useState<number>(0);


  const handleTimerComplete = () => {
    if (activeComponent === "pomodoro") {
      const newCount = pomodoroCount + 1;
      setPomodoroCount(newCount);
      
      if (newCount % 4 === 0) {
        setActiveComponent("longBreak");
      } else {
        setActiveComponent("shortBreak");
      }
    } else {
      setActiveComponent("pomodoro");
    }
  };

  const renderComponent = () => {
    switch (activeComponent) {
      case "pomodoro":
        return <Pomodoro onComplete={handleTimerComplete} completedSessions={pomodoroCount} />;
      case "shortBreak":
        return <ShortBreak onComplete={handleTimerComplete} />;
      case "longBreak":
        return <LongBreak onComplete={handleTimerComplete} />;
      default:
        return <Pomodoro onComplete={handleTimerComplete} completedSessions={pomodoroCount} />;
    }
  };

  return (
    <div className="app-container">
      <div className="nav-buttons">
        <button 
          className={activeComponent === "pomodoro" ? "active" : ""} 
          onClick={() => setActiveComponent("pomodoro")}
        >
          Pomodoro
        </button>
        <button 
          className={activeComponent === "shortBreak" ? "active" : ""} 
          onClick={() => setActiveComponent("shortBreak")}
        >
          Short Break
        </button>
        <button 
          className={activeComponent === "longBreak" ? "active" : ""} 
          onClick={() => setActiveComponent("longBreak")}
        >
          Long Break
        </button>
      </div>
      
      <div className="timer-content">
        {renderComponent()}
      </div>
    </div>
  );
}

export default App;
