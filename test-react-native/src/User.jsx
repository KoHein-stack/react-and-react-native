import { use } from "react";
import { useState, useEffect } from "react";
export default function User() {
    const [user, setUser] = useState({});
    const importUser = { name: "John", age: 30, city: "New York" };

    useEffect(() => {
        const loadUser = async () => {
        setInterval(() => { 
        setUser(importUser);
        }, 2000);
    }
    loadUser();
}, []);

    return (
        <div>
            <h2>User Information</h2>
            <p>{`Name: ${user.name || "Loading..."}`}</p>
            <p>{`Age: ${user.age || "Loading..."}`}</p>
            <p>{`City: ${user.city || "Loading..."}`}</p>
        </div>
    );
}