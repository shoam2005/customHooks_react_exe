//סעיף 1
import { useState } from "react"

export function useToggle(initialValue){
   const [value,setValue]=useState(initialValue)

   const toggle=()=>setValue(prev=>!prev)
   const setTrue=()=>setValue(true)
   const setFalse=()=> setValue(false)
   return{value,toggle,setTrue,setFalse}
}