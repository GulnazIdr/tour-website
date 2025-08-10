fetch('footer.html')
.then(response => response.text())
.then(data => {
    document.getElementById('footer-placeholder').innerHTML = data;
    initModal();
})

function initModal() {
    const modal = document.querySelector(".modal");
    const success = document.querySelector(".success");
    const overlay = document.querySelector(".overlay");
    const openModalBtn = document.querySelector(".btn-open");
    const closeModalBtns = Array.from(document.querySelectorAll(".btn-close"));
    const modalBtn = document.querySelector(".btn");

    function closeModal(){
        modal.style.display = "none"
        overlay.style.display = "none"
        success.style.display = "none"
    };

    closeModal();

    const openModal = function(){
        modal.style.display = "flex"
        overlay.style.display = "flex"
    }

    const openSuccess = function(){
        success.style.display = "block"
        modal.style.display = "none"
    }

    overlay.addEventListener("click", closeModal)
    modalBtn.addEventListener("click", openSuccess)
    openModalBtn.addEventListener("click", openModal)

    closeModalBtns.forEach(element => {
        element.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function(e){
        if(e.key === "Escape" && (modal.style.display !== "none"  || !success.style.display !== "none")){
            closeModal();
        }
    });
}
    