'use strict'



//generating random number
const number= Math.floor(Math.random()*10)+1
document.querySelector('.random-number').textContent = number
let score = 20

//condtiton for check btn
document.querySelector('.btn').addEventListener('click',function(){
 const guess = Number(document.querySelector('.checked').value ) 
 if(!guess){
    document.querySelector('.guessed-number').textContent = 'No Number'
 }
    else if(guess===number){
        document.querySelector('.guessed-number').textContent = 'Correct Number'
    }
    else if(guess>number){
        if(score > 1){

            document.querySelector('.guessed-number').textContent="Too High"
            document.querySelector('.current-score').textContent = score
            score-- //score-- = score = score - 1
        }
        else{
              document.querySelector('.guessed-number').textContent="Game Over!"
              document.querySelector('.current-score').textContent = 0
        }
    }
    else if(guess<number){
        if(score<1){

         document.querySelector('.guessed-number').textContent="Too Small"
             document.querySelector('.current-score').textContent = score
            score-- //score-- = score = score - 1
        }
        else{
            document.querySelector('.guessed-number').textContent="Game Over!"
            
        }
    }
}
)



