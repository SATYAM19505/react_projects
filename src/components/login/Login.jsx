import React from 'react'
import './Login.css'

function Login(){
    let titles = ['Logitech MX Master 3S', 'Apple Pencil(2nd Gen)', 'Zebronics Zeb Transfer', 'Portronics Toad 23 Wireless Mouse'];
    let descriptions = {
        0: [<li>8,000 DPI</li>, <li>5 Programmable Buttons</li>],
        1: [<li>Intuitive touch surface</li>, <li>Designed for iPad Pro</li>],
        2: [<li>Intuitive touch surface</li>, <li>Designed for iPad Pro</li>],
        3: [<li>Wireless Mouse 2.4GHz</li>, <li>Optical Orientation</li>]
    };
    let prices = {
        0: [12495, 8999],
        1: [11900, 9199],
        2: [1599, 899],
        3: [599, 278]
    };
    let styles = {
        backgroundImage: 'linear-gradient(to right, #rgb(250, 97, 67) #DD2476)',
        border: '3px Solid #FFD700',
        borderRadius: '7px',
        margin: '10px'
    };
  return (
    <div>
        {titles.map((title,index)=>(
           <div key={index} style={styles} className='box'>
            <h3>{title}</h3>
            {descriptions[index]}
            <div className='price'>{prices[index]}</div>
            </div>
        ))}
    </div>
  );
}

export default Login;