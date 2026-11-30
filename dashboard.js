// Dashboard values

const productCount = document.getElementById("productCount");
const lowStockCount = document.getElementById("lowStockCount");
const pendingCount = document.getElementById("pendingCount");

if(productCount) productCount.textContent = "0";
if(lowStockCount) lowStockCount.textContent = "0";
if(pendingCount) pendingCount.textContent = "0";


// Theme Toggle

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    const themeButton =
    document.getElementById("themeButton");

    if(document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

        if(themeButton){
            themeButton.textContent = "☀️";
        }

    } else {

        localStorage.setItem("theme", "light");

        if(themeButton){
            themeButton.textContent = "🌙";
        }
    }
}


// Load Theme

window.onload = function(){

    const savedTheme =
    localStorage.getItem("theme");

    const themeButton =
    document.getElementById("themeButton");

    if(savedTheme === "dark"){

        document.body.classList.add("dark-mode");

        if(themeButton){
            themeButton.textContent = "☀️";
        }

    }else{

        if(themeButton){
            themeButton.textContent = "🌙";
        }

    }

}