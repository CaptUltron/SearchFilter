import React, { useState } from "react";
import "./Debounce.css";

const Debounce = () => {

    const [normalText, setNormalText] = useState("");
    const [debounceText, setDebounceText] = useState("");
    const [throttleText, setThrottleText] = useState("");

    const [normalTextHistory, setNormalTextHistory] = useState([]);
    const [normalCounter, setNormalCounter] = useState(0);

    // debounce
    const [debounceTextHistory, setDebounceTextHistory] = useState([]);
    const [debounceCounter, setDebounceCounter] = useState(0);
    const [timer, setTimer] = useState(null);

    //throttle
    const [throttleTextHistory, setThrottleTextHistory] = useState([]);
    const [throttleCounter, setThrottleCounter] = useState(0);
    const [ThrottleTimer, setThrottleTimer] = useState(false);

    const handleNormalAPI = (event) => {
        setNormalText(event.target.value);
        setNormalTextHistory((prev) => [...prev, event.target.value])
        setNormalCounter((prev) => prev = prev + 1)
    }

    //debounce
    const handleDebounceAPI = (event) => {

        setDebounceText(event.target.value);

        //Every keystroke clears the previous timer.
        clearTimeout(timer);

        // A new timer starts.
        // Only when the user stops typing for 800ms does the callback execute.
        const timerId = setTimeout(() => {
            setDebounceCounter((prev) => prev = prev + 1);
            setDebounceTextHistory((prev) => [...prev, event.target.value]);
        }, 2000);

        setTimer(timerId);
    }

    //debounce
    const handleThrottleAPI = (event) => {

        setThrottleText(event.target.value)

        if (ThrottleTimer) return;

        setThrottleCounter((prev) => prev = prev + 1);
        setThrottleTextHistory((prev) => [...prev, event.target.value]);
        setThrottleTimer(true);

        setTimeout(() => {
            setThrottleTimer(false)
        }, 2000)

    }


    return (

        <div className="container">
            <h1>Debounce vs Throttle Demo</h1>

            <div className="cards">
                {/* Normal */}

                <div className="card">
                    <h2>No Optimization</h2>

                    <input
                        value={normalText}
                        onChange={handleNormalAPI}
                        type="text"
                        placeholder="Type here..."
                    />

                    <p><strong>Normal API Called::</strong>
                        <ul>
                            {normalTextHistory.map((item, index) =>
                                <li key={index}>{item}</li>)}
                        </ul>
                    </p>

                    <h3>API Calls</h3>

                    <div className="counter">{normalCounter}</div>
                </div>

                {/* Debounce */}

                <div className="card">
                    <h2>Debounce (2000ms)</h2>

                    <input
                        value={debounceText}
                        onChange={handleDebounceAPI}
                        type="text"
                        placeholder="Type here..."
                    />
                    <p><strong>Debounce API called::</strong>
                        <ul>
                            {debounceTextHistory.map((item, index) =>
                                <li key={index}>{item}</li>)}
                        </ul>
                    </p>

                    <h3>API Calls</h3>
                    <div className="counter">{debounceCounter}</div>
                </div>

                {/* Throttle */}

                <div className="card">
                    <h2>Throttle (2000ms)</h2>

                    <input
                        value={throttleText}
                        onChange={handleThrottleAPI}
                        type="text"
                        placeholder="Type here..."
                    />
                    <p><strong>Throttle API called::</strong>
                        <ul>
                            {throttleTextHistory.map((item, index) =>
                                <li key={index}>{item}</li>)}
                        </ul>
                    </p>

                    <h3>API Calls</h3>

                    <div className="counter">{throttleCounter}</div>
                </div>
            </div>
        </div>
    );
}

export default Debounce;

