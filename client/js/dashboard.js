document.getElementById("chatCount").innerHTML =
localStorage.getItem("chatCount") || 0;

document.getElementById("symptomCount").innerHTML =
localStorage.getItem("symptomCount") || 0;

document.getElementById("medicineCount").innerHTML =
localStorage.getItem("medicineCount") || 0;

document.getElementById("appointmentCount").innerHTML =
localStorage.getItem("appointmentCount") || 0;

document.getElementById("bmiValue").innerHTML =
localStorage.getItem("bmi") || "--";

document.getElementById("lastMedicine").innerHTML =
localStorage.getItem("lastMedicine") || "None";