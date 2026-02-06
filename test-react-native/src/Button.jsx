import React from "react";
import styles from './css/Button.module.css';
import { useState } from "react";

  
function Button({ text }) {
    const [count, setCount] = useState(0); // ✅ Hook at top level

  function handleClick() {
    console.log("Before Set Count", count);
    setCount(count + 1);
    console.log("After Set Count", count); // still old value (normal React behavior)
  }
  return <button className={styles.button} onClick={handleClick}>{text}</button>;
}

export default Button;
