function calculateBMI(){
  let weighiput = prompt("Enter your Weight in KG")
  let heightinput = prompt("Enter your height in CM")

  let Weight = parseFloat(weighiput);
  let heightmm = parseFloat(heightinput);

  let height = heightmm / 100;

  let BMI = Weight / (height * height);

  document.getElementById("result").innerText = `your BMI is ${BMI.toFixed(2)}`;

}