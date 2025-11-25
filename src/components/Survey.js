 import { getAllByDisplayValue } from '@testing-library/react';
import './Survey.css'
 
 function Survey(){
    const name = "ayala"
    const family = "nisan"
    return (<>
    <h1>My Detailes</h1>
    <p>name: {name}</p>
    <p>family: {family}</p>
    <p>age:{2024-2005}</p>
    <p>phone:0548516274</p>
    <button onClick={()=>console.log(name+" "+family)}>Click me</button>
    </>
)
}
export default Survey;