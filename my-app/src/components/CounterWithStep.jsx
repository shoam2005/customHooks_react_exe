import { useCounterWithStep } from "../hooks/useCounterWithStep";
export function CounterWithStep(){
    const {value,inc,dec,reset}=useCounterWithStep(10,2)
    return(
        <>
        <div>
            <h3>counter with step</h3>
            <div>count:{value}</div>
            <button onClick={inc}>+</button>
            <button onClick={dec}>-</button>
            <button onClick={reset}>reset</button>
        </div>
        </>
    )
}