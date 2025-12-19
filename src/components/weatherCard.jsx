import React from 'react';
import"../styles/card.css"

export default function WeatherCard({city,temp,icon}){
    return (
        <div className='weather-card'>
          <h3>{city}</h3>
          <p>{temp}</p>
          <img src={icon} alt="ceci est une icone"></img>


        </div>
    )
}