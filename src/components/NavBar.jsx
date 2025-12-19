import React from 'react'
import'../styles/NavBar.css';
import {Link} from 'react-router-dom';

export default function NavBar(){
    return(
        <nav className='navbar'>
            <ul className='nav-links'>
                <li> <Link to= "/">Acceuil</Link></li>
                
                <li> <Link to= "/weather">Weather</Link></li>
                
                <li> <Link to= "/about">a propos</Link></li>
            </ul>
        </nav>
    );
}

