const searchBtn = document.getElementById("searchBtn");
const medicine = document.getElementById("medicine");
const result = document.getElementById("result");

searchBtn.addEventListener("click", async () => {

    const name = medicine.value.trim();

    if(name === ""){
        alert("Please enter a medicine name.");
        return;
    }

    result.innerHTML = "💊 Searching medicine information...";

    try{

        const response = await fetch("http://localhost:5000/medicine",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                medicine:name
            })

        });

        const data = await response.json();

console.log(data);

console.log("Received from server:", data);

result.innerHTML = `
<h2>Medicine Information</h2>
<pre style="white-space: pre-wrap; color:white;">
${data.reply}
</pre>
`;
let count = Number(localStorage.getItem("medicineCount")) || 0;
localStorage.setItem("medicineCount", count + 1);

localStorage.setItem("lastMedicine", name);

    }catch(error){

        console.error(error);

        result.innerHTML="❌ Unable to get medicine information.";

    }

});