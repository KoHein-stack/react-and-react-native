import { use, useEffect, useState } from 'react'
import Clock from './Clock.jsx'
import './App.css'
import Count from './Count.jsx';
import User from './User.jsx';
import Button from './Button.jsx';

function App() {
  const [name, setName] = useState('World');
  const [count, setCount] = useState(0);



  // State for color input and color list
  // Day - 3 
  const [color, setColor] = useState('');
  const [colors, setColors] = useState(['red', 'green', 'blue']);

  const AddColor = () => {
    setColors([...colors, color]);
    console.log(color);
    setColor('');
    console.log(colors);

  }

  // JSX
  const about = <p>This is a simple React application demonstrating state management using hooks.</p>;

  // End Day - 3
  const [user, setUser] = useState({
    name: 'Guest',
    hobbies: ['reading', 'gaming']
  });

  const [num, setNum] = useState(0);

  useEffect(() => {
    console.log("Component mounted or updated");
    setInterval(() => {
      setNum((prevNum) => prevNum + 1);
    }, 1000);
    return () => clearInterval
  }, []);


  const [newHobby, setNewHobby] = useState('');
  const AddHobby = () => {
    setUser({
      ...user, hobbies: [...user.hobbies, newHobby]
    })
    setNewHobby('');
  }

  return (
    <>
    <div>
      <h1>Welcome to the React App!</h1>
      <User />
      <Button text="Click Me!"  />
    </div>
      <hr color="green"/>
      <div>
        <h3><Clock /></h3>
      </div>
<hr color="yellow"/>

<Count />

      <div>
        <h3>{`Timer: ${num} seconds`}</h3>
      </div>
      <hr color="blue" />

      <div>
        <h3>User Profile</h3>
        <p>Name: {user.name}</p>
        <p>Hobbipes: </p>
        <p>Show the list of Hobbies:</p>

        <input type="text" value={newHobby} onChange={(e) => setNewHobby(e.target.value)} />
        <button onClick={AddHobby}>Add Hobby</button><br />
        <input className="newName" type="text" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />

        {user.hobbies.length === 0 && <p>No hobbies added</p>}
        {user.hobbies.length > 0 && (
          <ul>
            {user.hobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        )}
        <br />
        <h5>About</h5>
        {about}
      </div>
      <hr color='red' />
      <div>
        <h3>User Input</h3>
        <input type='text' value={color} onChange={(e) => setColor(e.target.value)}
          placeholder='Enter color ...'></input>
        <button onClick={AddColor}>Add Color</button>
      </div>
      <div>
        <h3>Color List</h3>
        {colors.length === 0 && <p>No color added</p>}
        {colors.length > 0 && (
          <ul>
            {colors.map((col, index) => (
              <li key={index}>{col}</li>
            ))}
          </ul>
        )}
      </div>

      <hr />
      <h3 className="logo">Hello {name}</h3>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Increment {count}
        </button>
        <button onClick={() => setCount((count) => count - 1)}>
          Decrement {count}
        </button>
        <button onMouseDown={() => setCount((count) => count + 2)}>
          Press {count}
        </button>
        <button onClick={() => setName(name === 'World' ? 'React' : 'World')}>
          Change Name
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
