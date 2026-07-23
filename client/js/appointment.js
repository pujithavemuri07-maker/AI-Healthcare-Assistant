const bookBtn = document.getElementById("bookBtn");
const result = document.getElementById("result");

bookBtn.addEventListener("click", () => {

    const appointment = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        doctor: document.getElementById("doctor").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        reason: document.getElementById("reason").value

    };

    if(
        !appointment.name ||
        !appointment.email ||
        !appointment.phone ||
        !appointment.date ||
        !appointment.time
    ){
        result.innerHTML="❌ Please fill all required fields.";
        return;
    }

    localStorage.setItem(
        "appointment",
        JSON.stringify(appointment)
    );

    result.innerHTML="✅ Appointment Booked Successfully!";
    let count = Number(localStorage.getItem("appointmentCount")) || 0;
localStorage.setItem("appointmentCount", count + 1);

});