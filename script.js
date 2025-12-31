// Potential text box for inputing target text
const text = `Before the year ends, I just want to say thank you for being my everything.
You’ve filled my life with so much happiness and love, and I’ll always cherish that.

Meeting you was the best thing that ever happened to me.
Choosing to love you was the best decision I’ve ever made.
Thank you for choosing me too.

I’ll always be by your side or right behind you no matter what.
Please remember that you always have me.
I’ll love you even during your toughest times, so you never have to pretend you’re okay when you’re not.

You are the most wonderful person I’ve ever met, and the best part of my life.
As long as I’m here, you’ll always have someone who loves you more than anything, supports you, believes in you, and is so proud of you.

Whenever you feel sad or just need someone, I’m always here for you.  I LOVE YOU SO MUCH !`;

// Converting the paragraph into an array - string is bad for manipulating
const paragraph = text.split("");


// Initiating how many letters are there
let i = 0; 
// var clickSound = new Audio("http://www.freesfx.co.uk/rx2/mp3s/6/18660_1464810669.mp3");

function dashOut (arr){
    
    if (i<arr.length) {
        console.log(arr[i]);
        document.querySelector(".textCont").textContent += arr[i];
        // $(".textCont").text() = $(".textCont").text() + arr[i];
        // clickSound.play();
        i++;
        console.log ('The i count: ' + i);
        setTimeout(function(){dashOut(arr)},interval(arr[i]));
    }
    
}

// setInterval(function(){(dashOut(paragraph))}, 500);



function interval(letter) {
    console.log(letter);
    if (letter == ";" || letter == "." || letter == ",") {
        return Math.floor(Math.random() * 500 + 500);
    } else {
        return Math.floor(Math.random() * 130 + 5);
    }
}


function startFromBegin (){
    i = 0;
    dashOut(paragraph);
}

startFromBegin();