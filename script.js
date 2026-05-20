const quote =
document.getElementById("quote");

async function getQuote(){

try{

quote.innerText =
"Loading...";

const response =
await fetch(
"https://api.quotable.io/random"
);

if(!response.ok){

throw new Error(
"API Error"
);

}

const data =
await response.json();

quote.innerText =
data.content;

}

catch(error){

quote.innerText =
"Failed to load quote";

console.log(error);

}

}

getQuote();