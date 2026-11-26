import { useState } from "react"
import { usePrevious } from "../hooks/usePrevious"

export function Previous(){
    const [count,setCount]=useState(0)
    const prevCount=usePrevious(count)
    
    return(
        <>
        <h3>previous</h3>
        <p>count current:{count} previous:{prevCount}</p>
        <button onClick={()=> setCount(prev=>prev+1)}>+</button>
        </>
    )
}