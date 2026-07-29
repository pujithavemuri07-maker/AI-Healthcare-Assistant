const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    if(email === "" || password === ""){

        message.innerHTML = "❌ Please enter Email and Password.";

        return;

    }

    message.innerHTML = "✅ Login Successful!";

    localStorage.setItem("userEmail", email);

});