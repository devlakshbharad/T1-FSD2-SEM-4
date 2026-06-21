import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Myapp from './Myapp.jsx'
import T1 from "./task1(rules).jsx"
import S from "./task2.jsx"
import Prop1  from './Props1.jsx'
import Example1 from './Example1.jsx'
import E1 from "./Event1.jsx"
import E3 from "./Event3.jsx"
import T4 from "./Hooks/task4.jsx"



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <T4 />
  </StrictMode>,
)
