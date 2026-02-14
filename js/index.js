const toggle = document.getElementById("themeToggle");
const mainDiv = document.querySelector(".topMainDiv");
const icon = toggle.querySelector("i");

// LOAD SAVED THEME
if(localStorage.getItem("theme") === "dark"){
    mainDiv.classList.add("dark");
    icon.classList.replace("fa-sun","fa-moon");
}

toggle.addEventListener("click", () => {

    mainDiv.classList.toggle("dark");

    if(mainDiv.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        icon.classList.replace("fa-sun","fa-moon");
    }
    else{
        localStorage.setItem("theme","light");
        icon.classList.replace("fa-moon","fa-sun");
    }

});
