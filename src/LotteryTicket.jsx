import {useState} from 'react';

export default function LotteryTicket(){
    let [randomNum, setRandomNum] = useState(0);
    let [lotteryWinner, setLotteryWinner] = useState("");

    function winner(randomNumber){
        let sum = 0;
        while(randomNumber != 0){
            let rem = randomNumber % 10;
            sum += rem;
            randomNumber = Math.trunc(randomNumber/10);
        }
        return sum;
    };

    let randomNumber = ()=>{
        let num = 99 + Math.floor(Math.random() * 900) + 1;
        setRandomNum(num);
        if(winner(num) === 15){
            setLotteryWinner("!!! Congratulations, You won the Lottery ticket !!!");
        }
    };

    return(
        <div>
            <h1 style={{color:'#ffa237', textAlign:'center'}}>Lottery</h1>
            <h3 style={{color:'#f6334d', textAlign:'center'}}>{lotteryWinner}</h3>
            <h3>Lotttery Ticket = {randomNum}</h3>
            <button onClick={randomNumber} style={{backgroundImage:'linear-gradient(to right, #7bfd36, #16caf7)', width:'200px'}}>Get New Ticket</button>
        </div>
    );
}