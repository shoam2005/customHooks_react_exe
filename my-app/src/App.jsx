import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import { Toggle } from './components/Toggle'
import { Counter } from './components/Counter'
import { CounterWithStep } from './components/CounterWithStep'
import { Input } from './components/Input'
import { TextArea } from './components/TextArea'
import { Previous } from './components/Previous'
import { Interval } from './components/Interval'
import { TimeoutDemo } from './components/TimeOut'
import { DocumentTitle } from './components/DocumentTitle'
import { WindowSize } from './components/WindowSize'
import { KeyPressDemo } from './components/KeyPress'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Toggle></Toggle>
      <Counter></Counter>
      <CounterWithStep></CounterWithStep>
      <Input></Input>
      <TextArea></TextArea>
      <Previous></Previous>
      <Interval></Interval>
      <TimeoutDemo></TimeoutDemo>
      <DocumentTitle></DocumentTitle>
      <WindowSize></WindowSize>
      <KeyPressDemo></KeyPressDemo>

    </>
  )
}

export default App
