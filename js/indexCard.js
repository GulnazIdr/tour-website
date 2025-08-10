const descr = document.querySelectorAll('.descr')

function createButton(content){
    const buttonClose = document.createElement('button');
    buttonClose.classList.add('remove-button');
    buttonClose.textContent = content;
    return buttonClose;
}

document.addEventListener("DOMContentLoaded", function() {
    const panes = document.querySelectorAll('.pane');    

    panes.forEach(pane => {
        const descr = pane.querySelector('.descr')
        let isHidden = false;

        const button = createButton(isHidden ? "[-]" : "[+]")

        pane.prepend(button)
        isHidden = !isHidden

        button.addEventListener('click', function(){
            descr.classList.toggle('visible')
            const isHidden = descr.style.display == "none"
            button.textContent = isHidden ? "[-]" : "[+]"
        })
    })
});
  
