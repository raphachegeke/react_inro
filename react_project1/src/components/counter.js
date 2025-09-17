import { useState } from 'react';
import '../App.css';

function Counter() {

    let [count, firstCount] = useState(0);
    let add = () => firstCount(count + 1);
    let subtract = () => firstCount(count - 1);

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onclick={add}>Add</button>
            <button onclick={subtract}>Subtract</button>
        </div>
    );

}
export default Counter