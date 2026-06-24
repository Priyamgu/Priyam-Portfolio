const cards = document.querySelectorAll(".video-card");

cards.forEach(card => {

card.addEventListener("mousemove",(e)=>{

let x = e.offsetX;
let y = e.offsetY;

let rotateY = (x - card.clientWidth/2)/15;
let rotateX = -(y - card.clientHeight/2)/15;

card.style.transform =
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"perspective(1000px) rotateX(0) rotateY(0)";

});

});