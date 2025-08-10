const boxer = boxercontainer.querySelector("img"), 
//const boxer = body.querySelector("body"),

maxMove = boxercontainer.offsetWidth,
boxerCenterX = boxer.offsetLeft + boxer.offsetWidth,
boxerCenterY = boxer.offsetTop + boxer.offsetHeight,
fluidboxer = window.matchMedia("(min-width: 1565px)");


function getMousePos(xRef, yRef){
    let panelRect = boxercontainer.getBoundingClientRect();
    return{
        x: Math.floor(xRef - panelRect.left) / (panelRect.right-panelRect.left)*boxercontainer.offsetWidth, 
        y: Math.floor(yRef - panelRect.top) / (panelRect.bottom-panelRect.top)*boxercontainer.offsetHeight, 
    };
}

document.body.addEventListener("mousemove", function(e){
    let mousePos = getMousePos(e.clientX, e.clientY),
    distX = mousePos.x - boxerCenterX+250,
    distY = mousePos.y - boxerCenterY+250;
    if(fluidboxer.matches){
        boxer.style.transform = "translate("+(distX)+"px,"+(distY)+"px)";
        boxercontainer.style.backgroundPosition = `calc(50% + ${distX/50}px) calc(50% + ${distY/50}px)`
    }
})