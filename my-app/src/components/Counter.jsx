import { useCounter } from "../hooks/useCounter";
export function Counter(){
    const {value,inc,dec,reset}=useCounter(10)
    return(
        <>
        <div>
            <h3>counter</h3>
            <div>count:{value}</div>
            <button onClick={inc}>+</button>
            <button onClick={dec}>-</button>
            <button onClick={reset}>reset</button>
        </div>
        </>
    )
}