const startBtn = document.querySelector('#start')
const screens = document.querySelectorAll('.screen')
const timeList = document.querySelector('#time-list')
let time = 0
let score = 0
const timeEl = document.querySelector('#time')
const board = document.querySelector('#board')
const colors = ['#0096c7', '#f77f00', '#f4acb7', '#00a896']
const againBtn = document.querySelector('#restart-button'); 

let interval;

const images = ["url('../images/bali.png')", "url('../images/bangkok.png')", "url('../images/paris.png')"]

startBtn.addEventListener('click', (event) => {
    event.preventDefault()
    screens[0].classList.add('up')
})

againBtn.addEventListener('click', (event) =>{
    event.preventDefault()
    screens[0].classList.remove('up')
    screens[1].classList.remove('up')

    const containItem = document.querySelector('.circle')
    if(board.contains(containItem)) board.removeChild(containItem);

    if(interval) clearInterval(interval)
    board.innerHTML = ""
    timeEl.parentNode.classList.remove('hide')

    screens[0].classList.add('up')
})

timeList.addEventListener('click', (event) => {
    if(event.target.classList.contains('time-btn')){
        time = parseInt(event.target.getAttribute('data-time'))
        screens[1].classList.add('up')
        startGame()
    }
})

//board.addEventListener('click', event =>{
    //const circle = document.querySelector('.circle')
    //score++
    //event.target.remove()
    //circle.remove()
//})


function creation(event){{
    score++
    createRandomCircle()
    event.target.remove()
}}


function startGame(){
    if(interval) clearInterval(interval)
    createRandomCircle()
    timeEl.innerHTML = `00:${time}`
    interval = setInterval(decreaseTime, 1000)
}

function decreaseTime(){
    if(time === 0){
        finishGame()
    }else{
        let current = --time
        if(current < 10){
            current = `0${current}`
        }
        setTime(current)
    }
}

function setTime(value){
    timeEl.innerHTML = `00:${value}`
}

function finishGame(){
    board.innerHTML = `<h1> Score: <span class="primary">${score}</span></h1>`  
    timeEl.parentNode.classList.add('hide')
}

function createRandomCircle(){
   // const size = getRandomNumber(10,60)
    size = 120
    const circle = document.createElement('div')

    //const {width,height} = board.getBoundingClientRect()

    const x = getRandomNumber(0, 360)
    const y = getRandomNumber(0, 360)
    
    circle.style.width = `${size}px`
    circle.style.height = `${size}px`

    circle.style.top = `${x}px`
    circle.style.left = `${y}px`

    circle.classList.add('circle')
    circle.addEventListener('click', creation)

    setColor(circle)
    board.append(circle)
}

function getRandomNumber(min, max){
    return Math.round(Math.random()*(max-min)+min)
}

function setColor(element){
    let color = getRandomColor()
   // element.style.backgroundColor = color

   element.style.backgroundImage = color
}

function getRandomColor(){
    // const index = Math.floor(Math.random()*colors.length)
    // return colors[index]

    const index = Math.floor(Math.random()*images.length)
    return images[index]
}