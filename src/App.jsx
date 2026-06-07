import React, { useState } from "react";
import "./App.css";

function App() {
  const [lights, setLights] = useState(true);
  const [fan, setFan] = useState(false);
  const [ac, setAc] = useState(true);
  const [door, setDoor] = useState(false);

  return (
    <div className="container">
      <div className="dashboard">
        <h1>🏠 Smart Home Dashboard</h1>
        <p className="subtitle">Control your smart devices</p>

        <div className="cards">

          <div className="card">
            <div className="icon">💡</div>
            <h3>Lights</h3>
            <p>{lights ? "ON" : "OFF"}</p>
            <button onClick={() => setLights(!lights)}>
              {lights ? "Turn Off" : "Turn On"}
            </button>
          </div>

          <div className="card">
            <div className="icon">🌀</div>
            <h3>Fan</h3>
            <p>{fan ? "ON" : "OFF"}</p>
            <button onClick={() => setFan(!fan)}>
              {fan ? "Turn Off" : "Turn On"}
            </button>
          </div>

          <div className="card">
            <div className="icon">❄️</div>
            <h3>Air Conditioner</h3>
            <p>{ac ? "ON" : "OFF"}</p>
            <button onClick={() => setAc(!ac)}>
              {ac ? "Turn Off" : "Turn On"}
            </button>
          </div>

          <div className="card">
            <div className="icon">🚪</div>
            <h3>Door Lock</h3>
            <p>{door ? "Locked" : "Unlocked"}</p>
            <button onClick={() => setDoor(!door)}>
              {door ? "Unlock" : "Lock"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;