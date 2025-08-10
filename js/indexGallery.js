const slidesRow = document.querySelectorAll('.slide')
const slidesColumn = document.querySelectorAll('.slide2');

function clearActiveClasses(slides, slide){
    slides.forEach((slide) => {
        slide.classList.remove('active')
    })
}

for(const slideRow of slidesRow){
    slideRow.addEventListener('click', () =>{
        clearActiveClasses(slidesRow, slideRow)
        slideRow.classList.add('active')
    })
}


for(const slideColumn of slidesColumn){
    slideColumn.addEventListener('click', () =>{
        clearActiveClasses(slidesColumn, slideColumn)
        slideColumn.classList.add('active')
    })
}





