function calculateBMI() {
  const weight = window.prompt('Enter your weight (kg):');
  const height = window.prompt('Enter your height (m):');

  if (isNaN(weight) || isNaN(height)) {
    alert('Invalid input! Please enter valid numbers.');
    return;
  }

  const bmi = weight / height;
  alert(`Your BMI is: ${bmi}`);

 
  if (bmi < 18.5) alert('Underweight');
  else if (bmi < 25) alert('Normal weight');
  else if (bmi < 30) alert('Overweight');
  else alert('Obesity');
}

calculateBMI();