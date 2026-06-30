const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/foodtracker');

const foodSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  protein: Number,
});
const Food = mongoose.model('Food', foodSchema);

app.get('/api/foods', async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
});

app.post('/api/foods', async (req, res) => {
  const newFood = new Food(req.body);
  await newFood.save();
  res.json(newFood);
});

app.delete('/api/foods/:id', async (req, res) => {
  await Food.findByIdAndDelete(req.params.id);
  res.json({ message: 'Food deleted' });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});