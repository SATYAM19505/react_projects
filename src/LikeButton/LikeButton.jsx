import { useState } from "react";
import './LikeButton.css'

export default function LikeButton(){
    let [moves, setMoves] = useState({blue:0, yellow:0, green:0, red:0});
    let updateBlue = ()=>{
        setMoves({...moves, blue: moves.blue + 1});
    };
    let updateYellow = ()=>{
        setMoves({...moves, yellow: moves.yellow + 1});
    };
    let updateGreen = ()=>{
        setMoves({...moves, green: moves.green + 1});
    };
    let updateRed = ()=>{
        setMoves({...moves, red: moves.red + 1});
    };
    return(
        <div style={{backgroundColor:'#1c1919'}} className="box">
            <p>Blue Moves = {moves.blue}</p>
            <button style={{backgroundColor:'blue'}} onClick={updateBlue}>+1</button>

            <p>Yellow Moves = {moves.yellow}</p>
            <button style={{backgroundColor:'yellow'}} onClick={updateYellow}>+1</button>

            <p>Green Moves = {moves.green}</p>
            <button style={{backgroundColor:'green'}} onClick={updateGreen}>+1</button>

            <p>Red Moves = {moves.red}</p>
            <button style={{backgroundColor:'red'}} onClick={updateRed}>+1</button>
        </div>
    );
}