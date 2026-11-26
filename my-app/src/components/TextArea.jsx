import React from "react"
import { useInput } from "../hooks/useInput"
import { useTextArea } from "../hooks/useTextArea"
export function TextArea(){
    const {value,onChange,setValue,reset}=useTextArea('')
    return(
        <>
        <h3>text area</h3>
        <textarea type="text" value={value} onChange={onChange} placeholder="enter input" />
        <p>value:{value}</p>
        <button onClick={reset}>reset</button>
        </>
    )
}