const checkBtn = document.getElementById("checkBtn");
const symptoms = document.getElementById("symptoms");
const result = document.getElementById("result");

checkBtn.addEventListener("click", async () => {

    const text = symptoms.value.trim();

    if (text === "") {
        alert("Please enter your symptoms.");
        return;
    }

    result.innerHTML = "🤖 Analyzing your symptoms...";

    try {

        const response = await fetch("http://localhost:5000/symptom", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                symptoms: text
            })

        });

        const data = await response.json();

        result.innerHTML = data.reply;
        let count = Number(localStorage.getItem("symptomCount")) || 0;
localStorage.setItem("symptomCount", count + 1);

    } catch (error) {

        result.innerHTML = "❌ Unable to analyze symptoms.";

        console.error(error);

    }

});