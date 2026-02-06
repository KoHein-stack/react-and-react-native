import React, { useState, useEffect } from 'react';

const Clock = () => {
    const [time, setTime] = useState(() => new Date());

   useEffect(() => {
    const timerId = setInterval(() => {
        setTime(new Date());
    },1000);
    return () => clearInterval(timerId);
   }, [])


    const clockStyle = {
        textAlign: 'center',
        backgroundColor: '#282c34',
        color: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        fontFamily: 'Arial, sans-serif',
    };

    return (
        <div style={clockStyle}>
            <h1>Current Time</h1>
            <p>{time.toLocaleTimeString()}</p>
        </div>
    );
};

export default Clock;