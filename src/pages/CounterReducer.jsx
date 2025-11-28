import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from '../redux/counterSlice';

function CounterReducer() {
    const count = useSelector((state)=>state.counter.value)
    const dispatch = useDispatch();
    return (
        <div  style={{ padding: 20 }}>
            <h1>Counter:{count}</h1>
            <button onClick={()=>dispatch(increment())}>Increment</button>
            <button onClick={()=>dispatch(decrement())}>Decrement</button>
            <button onClick={()=>dispatch(incrementByAmount(5))}>+5</button>
        </div>
    )
}

export default CounterReducer