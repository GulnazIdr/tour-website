const items = document.querySelectorAll('.item')
const places = document.querySelectorAll('.place')

let chosenEl = null;

for(const place of places){
    place.addEventListener('drop',dragdrop)
    place.addEventListener('dragover',dragover)
    place.addEventListener('dragenter',dragenter)
    place.addEventListener('dragleave',dragleave)
}

for(const item of items){
    item.addEventListener('dragstart', dragstart)
    item.addEventListener('dragend', dragend)
}

function dragstart(event){
    chosenEl = event.target;
    event.target.classList.add('hold')
    setTimeout(() => {
        event.target.classList.add('hide')
    }, 0);

    //1 способ
    //event.dataTransfer.clearData("text/plain")
    //event.dataTransfer.setData("text/plain", event.currentTarget.id);
}

function dragend(event){
    event.target.classList.remove('hold', 'hide')
    event.target.className = 'item'
}

function dragenter(event){
    event.currentTarget.classList.add('chosen')
}

function dragleave(event){
    event.currentTarget.classList.remove('chosen')
}

function dragdrop(event){
    event.preventDefault()
    event.currentTarget.classList.remove('chosen')

    const containItem = event.currentTarget.querySelector('.item')
    if(!containItem) event.currentTarget.append(chosenEl);
  
    //1 способ
    //const data = event.dataTransfer.getData("text/plain");
    //event.currentTarget.append(document.getElementById(data));
}

function dragover(event){
    event.preventDefault()
}
