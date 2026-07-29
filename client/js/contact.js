const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", () => {

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const message = document.getElementById("message").value;

    const status = document.getElementById("status");

    if(name === "" || email === "" || message === ""){

        status.innerHTML = "❌ Please fill all fields.";

        return;

    }

    status.innerHTML = "✅ Message Sent Successfully!";

});