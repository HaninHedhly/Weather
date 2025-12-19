import React , {useState} from "react";
import styles from '../styles/useState.module.css' ; 

export default function WeatherObject (){
    const [weather , setWeather]=useState({
        city : 'Tunis',
        temp : 25 , 
        condition : 'ensoleille',
    })

    const updateTemperature = () =>{
        setWeather((prevWeather) => ({
            ...prevWeather , 
            temp : prevWeather.temp +1 , 
        }))
    }

    return (
    <div style={{ textAlign:'center' , marginTop:'40px' }}>
        <h2>météo actuelle</h2>
        <p>ville: {weather.city}</p>
        <p>température: {weather.temp}</p>
        <p>condition: {weather.condition}</p>
        
        <button className={styles.btnstyles}>change la ville</button>
        <button>change la température</button>
    </div>
)
}

