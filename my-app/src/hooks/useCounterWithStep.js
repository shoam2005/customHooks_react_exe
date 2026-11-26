import { useState } from "react"
export function useCounterWithStep(initialInput,step) {

    const [value, setValue] = useState(initialInput)
    const inc = () => setValue(prev => prev + step)
    const dec = () => setValue(prev => prev - step)
    const reset = () => setValue(initialInput)
    return { value, inc, dec, reset }

}