import React,{useState,useEffect,useRef} from "react";

function StopWatch(){

    const [timeElapsed, setTimeElapsed] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const startTimeRef = useRef(0);
    const intervalRef = useRef(null);

    useEffect(() =>{
        if (isRunning){
            intervalRef.current = setInterval(() =>
                {setTimeElapsed(Date.now() - startTimeRef.current)},10);
        }
        return ()=> {clearInterval(intervalRef.current)}
    }, [isRunning])




    const handleStart = () =>{
        setIsRunning(true);
        startTimeRef.current = Date.now() - timeElapsed;
    }

    const handleStop =() =>{
        setIsRunning(false);
    }

    const handleReset = ()=>{
        setTimeElapsed(0);
        setIsRunning(false);
        
    }


    const formatTime =()=>{
        const hours = Math.floor(timeElapsed/3600000)
        const minutes = Math.floor((timeElapsed %3600000)/60000);
        const seconds = Math.floor((timeElapsed % 60000)/1000);
        const milliseconds = Math.floor((timeElapsed % 1000)/10);

        return `${hours.toString().padStart(2, "0")}: 
        ${minutes.toString().padStart(2, "0")}: 
        ${seconds.toString().padStart(2, "0")}: 
        ${milliseconds.toString().padStart(2, "0")} `
    }
    return(<div>
            <div><h1 style={{fontFamily : "sans-serif", fontSize : "60px"}}>{formatTime()}</h1></div>
            <br />
            <div style={{display : "flex", justifyContent : "space-around"}}>
            <button style={{backgroundColor: "green", width : "115px"}} onClick={handleStart}>Start</button>
            <button style={{backgroundColor: "red", width : "115px"}} onClick={handleStop}>Pause</button>
            <button style={{backgroundColor: "blue", width : "115px"}} onClick={handleReset}>Reset</button>
        </div>
    </div>);
}

export default StopWatch;