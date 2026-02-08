'use strict'
//generating random number
let number= Math.floor(Math.random()*10)+1
// document.querySelector('.random-number').textContent = number
let score = 20;
let highscore = 0 ;

//condtiton for check btn
document.querySelector('.btn').addEventListener('click',function(){
 const guess = Number(document.querySelector('.checked').value ) 
 
 //When No input
 if(!guess){
    document.querySelector('.guessed-number').textContent = 'No Number'
 }
 //When Player Wins
    else if(guess===number){
        document.querySelector('.guessed-number').textContent = 'Correct Number'
        document.querySelector('.random-number').textContent = number

        document.querySelector('body').style.backgroundColor = '#60b347';
        document.querySelector('.random-number').style.width = '200px';
        if(score>highscore){
          highscore=score
          document.querySelector('.high-score').textContent = highscore;
           
        }
    }

    else if(guess!==number)
    {
        if(score > 1){
            document.querySelector('.guessed-number').textContent = guess > number ? 'Too High' : 'Too Low'
            score--;
        }
    }  else{
              document.querySelector('.guessed-number').textContent="Game Over!"
              document.querySelector('.current-score').textContent = 0
        }
    })

//Rest Button 
 document.querySelector('.reset').addEventListener('click',function(){

    score = 20;
number= Math.floor(Math.random()*10)+1  
    // score 
    document.querySelector('.current-score').textContent = score
    //guessed Number
     document.querySelector('.guessed-number').textContent = 'start Guessing...'
     //background color
      document.querySelector('body').style.backgroundColor = '#000000';
      //random number width
        document.querySelector('.random-number').style.width = '100px';
        document.querySelector('.random-number').textContent = '?'
        document.querySelector('.checked').value = ''
 })



 
    //Number is too High
//     else if(guess>number){
//         if(score > 1){

//             document.querySelector('.guessed-number').textContent="Too High"
//              score-- 
//             document.querySelector('.current-score').textContent = score
//            //score-- = score = score - 1
//         }
//         else{
//               document.querySelector('.guessed-number').textContent="Game Over!"
//               document.querySelector('.current-score').textContent = 0
//         }
//     }
//     //Number is too Low
//     else if(guess<number){
//         if(score > 1 ){

//          document.querySelector('.guessed-number').textContent="Too Small"
//          score-- 
//              document.querySelector('.current-score').textContent = score
//             //score-- = score = score - 1
//         }
//         else{
//             document.querySelector('.guessed-number').textContent="Game Over!"
//              document.querySelector('.current-score').textContent = 0 
            
//         }
//     }
// }
// )

