//סעיף 1
import { useToggle } from "../hooks/useToggle"
export function Toggle(){
     const {value,toggle,setTrue,setFalse}=useToggle(false)
    return(
        <>
        <div>
            <h3>Toggle</h3>
            <p>status:{value?'on':'off'}</p>
            <button onClick={toggle}>toggle</button>
            <button onClick={setTrue}>on</button>
            <button onClick={setFalse}>off</button>
        </div>
        </>
    )
}