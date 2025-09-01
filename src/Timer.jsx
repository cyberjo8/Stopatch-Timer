import { useState, useEffect,useRef } from "react"

export default function Timer(){
        const[timeDisplay, setTimeDisplay] = useState({hour:0, minutes:0, seconds:0});
        const [timeDuration, setTimeDuration] = useState(0);
        const [isRunning, setIsRunning] = useState(false);
        const startTimeRef = useRef(0);
        const intervalRef = useRef(null);

        useEffect(()=>{

            if (isRunning){
            const tick = () => {
                const remainingTime = startTimeRef.current - Date.now();
                if (remainingTime <= 0) {
                    setTimeDuration(0);
                    alert("Time Is Up");
                    clearInterval(intervalRef.current);
                    setIsRunning(false);
                } else {
                    setTimeDuration(remainingTime);
                }
            };

            tick();
            intervalRef.current = setInterval(tick, 1000);
        }

        return () => clearInterval(intervalRef.current);
    }, [isRunning]);


    function start() { 

        if (timeDuration > 0 && !isRunning) {
            startTimeRef.current = Date.now() + timeDuration;
            setIsRunning(true);
            return;
    }
        const totalMs =
            timeDisplay.hour*3600000 +
            timeDisplay.minutes*60000 +
            timeDisplay.seconds*1000;
        if(totalMs <=0 ) return;
        

        startTimeRef.current = totalMs + Date.now();
        setIsRunning(true);
    }


        function stop(){
            setIsRunning(false);
        }

        function reset(){
            setTimeDuration(0);
            setIsRunning(false);
            
        }

        const changeHr = (event)=>setTimeDisplay({...timeDisplay, hour: Math.min(Number(event.target.value),23)})
        const changemins = (event)=>setTimeDisplay({...timeDisplay, minutes:Math.min(Number(event.target.value),59)})
        const changesecs =(event)=>setTimeDisplay({...timeDisplay, seconds: Math.min(Number(event.target.value),59)})
        
        const formatTime =()=>{
            const hours = Math.floor(timeDuration/3600000)
            const minutes = Math.floor((timeDuration %3600000)/60000);
            const seconds = Math.floor((timeDuration % 60000)/1000);


            return `${hours.toString().padStart(2, "0")}: 
            ${minutes.toString().padStart(2, "0")}: 
            ${seconds.toString().padStart(2, "0")} `
    
        }
    
    return(
        <div>
            <div>
            <input type="number" className="styled-input" min={0}  value={timeDisplay.hour} 
             onChange={changeHr}/>

            <input type="number" className="styled-input" min={0}  value={timeDisplay.minutes} 
             onChange={changemins} />

            <input type="number" className="styled-input" min={0}  value={timeDisplay.seconds}
             onChange={changesecs} />

            <p className="timedisp">
            {`${timeDisplay.hour.toString().padStart(2, "0")} h:
            ${timeDisplay.minutes.toString().padStart(2, "0")} m:
            ${timeDisplay.seconds.toString().padStart(2, "0")} s`}
            </p>
            </div>


            
            <button style={{backgroundColor: "green", width : "115px"}} onClick={start} >Start</button>
            <button style={{backgroundColor: "red", width : "115px"}} onClick={stop}>Pause</button>
            <button style={{backgroundColor: "blue", width : "115px"}} onClick={reset}>Reset</button>
            
            <p style={{fontFamily : "sans-serif", fontSize : "60px"}}> {formatTime()}</p>
        </div>
    );
        

}