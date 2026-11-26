import { useState } from "react"

export function useCounter(initialInput) {
    const [value,setValue]=useState(initialInput)
    const inc=()=>setValue(prev=>prev+1)
    const dec=()=> setValue(prev=>prev-1)
    const reset=()=>setValue(initialInput)
    return { value, inc, dec, reset }
}