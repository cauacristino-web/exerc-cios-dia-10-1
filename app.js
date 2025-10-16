const express = require('express');
const app = express();
const port = 8800;

function parseNums(req, res) {
  const n1 = parseFloat(req.params.numUm);
  const n2 = parseFloat(req.params.numDois);
  if (isNaN(n1) || isNaN(n2)) {
    res.send('Use números válidos.');
    return null;
  }
  return [n1, n2];
}

app.get('/soma/:numUm/:numDois', (req, res) => {
  const nums = parseNums(req, res);
  if (nums) res.send(`Resultado da soma: ${nums0 + nums[1]}`);
});

app.get('/subtracao/:numUm/:numDois', (req, res) => {
  const nums = parseNums(req, res);
  if (nums) res.send(`Resultado da subtração: ${nums0 - nums[1]}`);
});

app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
  const nums = parseNums(req, res);
  if (nums) res.send(`Resultado da multiplicação: {nums[0] * nums[1]}`);
});



app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
