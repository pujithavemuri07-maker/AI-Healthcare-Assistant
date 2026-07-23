const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        themeBtn.innerHTML="☀️";

        localStorage.setItem("theme","light");

    }else{

        themeBtn.innerHTML="🌙";

        localStorage.setItem("theme","dark");

    }

});

window.onload=()=>{

    if(localStorage.getItem("theme")==="light"){

        document.body.classList.add("light-mode");

        themeBtn.innerHTML="☀️";

    }

}