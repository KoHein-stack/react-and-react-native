import { useState } from 'react';

function Count() {
    const [num, setNum] = useState(0);

    const AddNum = () => {
        console.log("Incrementing");
        console.log("Previous",num);
        setNum((preCount) => preCount + 1);
    }

    const MinusNum = () => {
        console.log("Decrementing");
        console.log("Previous",num);
        setNum(preCount => preCount - 1);
    }

    return (
        <div>
            <h3>{`Count: ${num}`}</h3>
            {/* <button onClick= {() => setNum(num + 1)}>Increment</button>
            <button onClick= {() => setNum(num - 1)}>Decrement</button> */}

            <button onClick={AddNum}>Increment</button>
            <button onClick={MinusNum}>Decrement</button>
        </div>
    );

}

export default Count;