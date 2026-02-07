import React,{useState} from 'react'
const Counter=()=>{
    const[count,setCount]=useState(0)
    const onIncreament=()=>{
        setCount(count+1)
    }
    const onDecreament=()=>{
        setCount(count-1)
    }
    return(
        <>
            <div className="container">
                <h1 className="heading"> Counter </h1>
                <h1>{count}</h1>
            </div>
            <div>
                <button className="button" onClick={onIncreament}>Increase</button>
                <button className="button" onClick={onDecreament}>Decrease</button>
            </div>
        </>
    )
}
export default Counter