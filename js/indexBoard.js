const board = document.querySelector('#board')
const SQUARES_NUMBER = 200
const colors = ['#132a13', '#ecf39e', '#4f772d', '#57cc99', '#99d98c',
    '#76c893', '#80ed99', '#fdffb6', '#f4d35e', '#edf67d', '#8eecf5', '#4895ef', '#a2d6f9']
const clearBtn = document.getElementById('clearBtn');
const greenBtn = document.getElementById('greenbtn')

for(let i=0; i<SQUARES_NUMBER; i++){
    for(let j=0; j<SQUARES_NUMBER; j++){
        const square = document.createElement('div')
        square.classList.add('square')
        board.append(square)
    }
}

function updateSquares(color){
    const squares = document.querySelectorAll('.square')
    for(const square of squares){
        square.addEventListener('mouseover', () =>  setColor(square, color)) 
    }
}

function setColor(element, color){
    if(color != null){
        element.style.backgroundColor = color
        element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`
    }else{
        color = getRandomColor()
        element.style.backgroundColor = color
        element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`
    }
}

function getRandomColor(){
    const index = Math.floor(Math.random()*colors.length)
    return colors[index]
}

clearBtn.addEventListener('click', function(){
   const elements = document.querySelectorAll('.square')

    elements.forEach(square => {
        square.style.backgroundColor = '#1d1d1d'
        square.style.boxShadow = `0 0 2px #000`
    });
});

function red(){
    updateSquares('red')
}

function blue(){
    updateSquares('blue')
}

function green(){
    updateSquares('green')
}

function random(){
    updateSquares(null)
}




