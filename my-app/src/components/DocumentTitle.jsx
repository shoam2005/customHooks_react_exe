import { useState } from "react"
import { useDocumentTitle } from "../hooks/usedocumentTitle"

export function DocumentTitle(){
    const [title,setTitle]=useState('my app')
    useDocumentTitle(title)
    return(
        <>
        <h3>
            document title
        </h3>
        <input type="text" value={title}  onChange={(e)=> setTitle(e.target.value)}/>
        </>
    )
}