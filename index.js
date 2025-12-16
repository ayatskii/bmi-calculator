const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get('/', (req, res)=>{
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>BMI Calculator</title>
          <style>
            * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.container {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  max-width: 500px;
  width: 100%;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

form {
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 5px;
  color: #555;
  font-weight: bold;
}

input {
  padding: 12px;
  margin-bottom: 20px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #667eea;
}

button {
  padding: 15px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover {
  background: #5568d3;
}

.result {
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  margin: 20px 0;
  font-size: 18px;
}

.normal {
  background-color: #d4edda;
  color: #155724;
  border: 2px solid #c3e6cb;
}

.overweight {
  background-color: #fff3cd;
  color: #856404;
  border: 2px solid #ffeaa7;
}

.obese {
  background-color: #f8d7da;
  color: #721c24;
  border: 2px solid #f5c6cb;
}

.underweight {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 2px solid #bee5eb;
}

a {
  display: block;
  text-align: center;
  padding: 10px;
  background: #6c757d;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: background 0.3s;
}

a:hover {
  background: #5a6268;
}

@media (max-width: 600px) {
  .container {
    padding: 20px;
  }
  
  input, button {
    font-size: 14px;
  }
}

          </style>
        </head>
        <body>
          <div class="container">
            <h1>BMI Calculator</h1>
            <form action="/calculate-bmi" method="POST">
              <label for="weight">Weight (kg):</label>
              <input type="number" id="weight" name="weight" step="0.1" required>
              
              <label for="height">Height (m):</label>
              <input type="number" id="height" name="height" step="0.01" required>
              
              <button type="submit">Calculate BMI</button>
            </form>
          </div>
        </body>
        </html>
      `);
});

app.post('/calculate-bmi', (req, res)=>{
    const { weight, height } = req.body;

  if (!weight || !height || weight <= 0 || height <= 0) {
    return res.send(`
      <script>
        alert('Please enter valid positive numbers for weight and height');
        window.location.href = '/';
      </script>
    `);
  }
  const bmi = weight / ((height/100) * (height/100));
  let category = '';
  let colorClass = '';
  
  if (bmi < 18.5) {
    category = 'Underweight';
    colorClass = 'underweight';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal weight';
    colorClass = 'normal';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    colorClass = 'overweight';
  } else {
    category = 'Obese';
    colorClass = 'obese';
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>BMI Result</title>
      <style>
        * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.container {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  max-width: 500px;
  width: 100%;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

form {
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 5px;
  color: #555;
  font-weight: bold;
}

input {
  padding: 12px;
  margin-bottom: 20px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #667eea;
}

button {
  padding: 15px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover {
  background: #5568d3;
}

.result {
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  margin: 20px 0;
  font-size: 18px;
}

.normal {
  background-color: #d4edda;
  color: #155724;
  border: 2px solid #c3e6cb;
}

.overweight {
  background-color: #fff3cd;
  color: #856404;
  border: 2px solid #ffeaa7;
}

.obese {
  background-color: #f8d7da;
  color: #721c24;
  border: 2px solid #f5c6cb;
}

.underweight {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 2px solid #bee5eb;
}

a {
  display: block;
  text-align: center;
  padding: 10px;
  background: #6c757d;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: background 0.3s;
}

a:hover {
  background: #5a6268;
}

@media (max-width: 600px) {
  .container {
    padding: 20px;
  }
  
  input, button {
    font-size: 14px;
  }
}

      </style>
    </head>
    <body>
      <div class="container">
        <h1>Your BMI Result</h1>
        <div class="result ${colorClass}">
          <p>Your BMI: ${bmi.toFixed(2)}</p>
          <p>Category: ${category}</p>
        </div>
        <a href="/">Calculate Again</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(3000)