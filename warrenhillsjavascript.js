
function performAction() {
    var inputValue = document.getElementById("myInput").value;
    if (inputValue.trim() !== "")
        alert(inputValue);
}
inputBar.addEventListener("keydown", 
    function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            performAction();
        }
    }
);


function openNav() {
    document.getElementById("mySidebar").style.width = "250px";
    document.getElementById("openbtn").style.marginLeft = "250px";
}

function closeNav(){

    document.getElementById("mySidebar").style.width = 0;
    document.getElementById("openbtn").style.marginLeft = "0px";

}