let colors = ["red", "blue", "green", "pink", "brown", "yellow"]
let colorPickList = [...colors, ...colors  ]
let cardsCount = colorPickList.length;
const cards = document.querySelector('.cards')
let activeCard = null;
let countAppearingCard = 0;



function buildCard(color) {
    let parent = document.createElement("div")
    parent.classList.add('col-md-3')
    let child = document.createElement("div")
    child.setAttribute('data-color', color)
    child.classList.add('card')
    parent.appendChild(child)
    parent.addEventListener('click', function() {
        child.style.backgroundColor = color
        if (activeCard === null)
        {
            activeCard = child 
            return;
        }

        // card match
        let activeColor=activeCard.getAttribute('data-color') 
        let childColor = child.getAttribute('data-color') 

        if (activeColor === childColor) {
            activeCard = null;
            countAppearingCard += 2;
            if (countAppearingCard === cardsCount) {
                alert('you Win .....!refresh page to start again')
            }
            return;
        }





// cared not match
        setTimeout(function () {
            activeCard.style.backgroundColor = null;
            child.style.backgroundColor = null 
            activeCard=null
            return;
        },1000 )
    })
    return parent
}






for (let i = 0; i < cardsCount; i++) { 
    let randomIndex = Math.floor(Math.random()*colorPickList.length)
    let color=colorPickList[randomIndex]
    let card = buildCard(color)
    cards.appendChild(card)
    colorPickList.splice(randomIndex, 1)
    console.log(randomIndex);
    
}
console.log( buildCard("red"));
