function calculateBMI(){

    let height = document.getElementById("height").value;

    let weight = document.getElementById("weight").value;

    if(height==="" || weight===""){

        alert("Please enter all fields");

        return;

    }

    height = height/100;

    let bmi = weight/(height*height);

    let status="";

    if(bmi<18.5){

        status="Underweight";

    }

    else if(bmi<25){

        status="Normal Weight";

    }

    else if(bmi<30){

        status="Overweight";

    }

    else{

        status="Obese";

    }

    document.getElementById("result").innerHTML=
    `<h2>Your BMI : ${bmi.toFixed(2)}</h2>
     <h3>${status}</h3>`;
     localStorage.setItem("bmi", bmi.toFixed(1));

}
