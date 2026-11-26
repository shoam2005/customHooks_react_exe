import React from "react"
import { useInput } from "../hooks/useInput"
export function Input(){
    const {value,onChange,setValue,reset}=useInput('')
    return(
        <>
        <h3>Input</h3>
        <input type="text" value={value} onChange={onChange} placeholder="enter input" />
        <p>value:{value}</p>
        <button onClick={reset}>reset</button>
        </>
    )
}