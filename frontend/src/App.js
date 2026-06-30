import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- STYLES ---
const styles = {
  app: { 
    fontFamily: 'sans-serif', 
    backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  container: { 
    width: '90%', 
    maxWidth: '500px', 
    background: 'rgba(15, 15, 25, 0.88)',
    backdropFilter: 'blur(16px)',
    borderRadius: '20px', 
    padding: '25px', 
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)', 
    border: '1px solid rgba(255, 255, 255, 0.18)',
    position: 'relative',
    zIndex: 2 
  },
  header: { textAlign: 'center', marginBottom: '30px', color: '#fff' },
  h1: { fontSize: '2.5rem', margin: '0', fontWeight: 700, background: 'linear-gradient(90deg, #ff8a00, #e52e71)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  tagline: { margin: '5px 0 0', opacity: 0.7 },
  card: { background: 'rgba(255, 255, 255, 0.1)', padding: '20px', borderRadius: '15px', marginBottom: '25px', border: '1px solid rgba(255, 255, 255, 0.2)' },
  cardTitle: { margin: '0 0 15px 0', fontSize: '1.1rem', color: '#fff', opacity: 0.9, fontWeight: 600 },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px 15px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.3)', background: 'rgba(0, 0, 0, 0.2)', color: '#fff', fontSize: '1rem', outline: 'none' },
  button: { padding: '12px 15px', borderRadius: '8px', border: 'none', background: 'linear-gradient(90deg, #ff8a00, #e52e71)', color: '#fff', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'transform 0.2s' },
  totalsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', textAlign: 'center' },
  totalValue: { fontSize: '2rem', fontWeight: 700, margin: '5px 0 0 0', color: '#fff' },
  totalLabel: { fontSize: '0.8rem', opacity: 0.7, color: '#fff' },
  foodList: { listStyle: 'none', padding: 0, margin: 0, maxHeight: '250px', overflowY: 'auto' },
  foodItem: { display: 'flex', alignItems: 'center', padding: '12px 5px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' },
  foodIcon: { fontSize: '1.5rem', marginRight: '15px' },
  foodDetails: { flexGrow: 1, color: '#fff' },
  foodName: { fontWeight: 600, margin: 0 },
  foodMacros: { fontSize: '0.8rem', opacity: 0.7, margin: 0 },
  deleteButton: { background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '1.2rem', opacity: 0.7 },
  logoutButton: { width: '100%', marginTop: '20px', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.2)' }
};

// --- Helper function for Food Emojis ---
const getFoodEmoji = (foodName) => {
    const name = foodName.toLowerCase();
    if (name.includes('biryani') || name.includes('rice')) return '🍛';
    if (name.includes('dosa') || name.includes('idli')) return '🥞';
    if (name.includes('pizza')) return '🍕';
    if (name.includes('burger')) return '🍔';
    if (name.includes('egg')) return '🍳';
    if (name.includes('chicken')) return '🍗';
    if (name.includes('salad') || name.includes('fruit')) return '🥗';
    return '🍴';
};

// --- LOGIN COMPONENT ---
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.h1}>Food Tracker</h1>
        <p style={styles.tagline}>Track Your Daily Food</p>
      </header>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h3 style={styles.cardTitle}>Login to Continue</h3>
        <div style={styles.inputGroup}>
          <input style={styles.input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button style={styles.button} type="submit">Login</button>
        </div>
      </form>
    </div>
  );
};

// --- DASHBOARD COMPONENT ---
const DashboardPage = ({ onLogout }) => {
  const [foodItems, setFoodItems] = useState([]);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');

  const API_URL = 'http://localhost:5000/api/foods';

  useEffect(() => {
    axios.get(API_URL)
      .then(response => setFoodItems(response.data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const handleAddFood = (e) => {
    e.preventDefault();
    if (!foodName || !calories || !protein) return;
    const newFood = { name: foodName, calories: Number(calories), protein: Number(protein) };
    axios.post(API_URL, newFood)
      .then(response => {
        setFoodItems([...foodItems, response.data]);
        setFoodName('');
        setCalories('');
        setProtein('');
      })
      .catch(error => console.error('Error adding food:', error));
  };

  const handleDeleteFood = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        setFoodItems(foodItems.filter(item => item._id !== id));
      })
      .catch(error => console.error('Error deleting food:', error));
  };

  const totalCalories = foodItems.reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = foodItems.reduce((sum, item) => sum + item.protein, 0);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.h1}>Food Tracker</h1>
        <p style={styles.tagline}>Welcome Back!</p>
      </header>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Add New Food</h3>
        <form onSubmit={handleAddFood} style={styles.inputGroup}>
          <input style={styles.input} type="text" placeholder="Food Name (e.g., Chicken Biryani)" value={foodName} onChange={(e) => setFoodName(e.target.value)} />
          <input style={styles.input} type="number" placeholder="Calories" value={calories} onChange={(e) => setCalories(e.target.value)} />
          <input style={styles.input} type="number" placeholder="Protein (g)" value={protein} onChange={(e) => setProtein(e.target.value)} />
          <button style={styles.button} type="submit">Add Food</button>
        </form>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Today's Overview</h3>
        <div style={styles.totalsGrid}>
          <div>
            <p style={styles.totalLabel}>TOTAL CALORIES</p>
            <p style={{...styles.totalValue, color: '#ff8a00'}}>{totalCalories}</p>
          </div>
          <div>
            <p style={styles.totalLabel}>TOTAL PROTEIN</p>
            <p style={{...styles.totalValue, color: '#00aaff'}}>{totalProtein}g</p>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Logged Food</h3>
        <ul style={styles.foodList}>
          {foodItems.length > 0 ? foodItems.map(item => (
            <li key={item._id} style={styles.foodItem}>
              <span style={styles.foodIcon}>{getFoodEmoji(item.name)}</span>
              <div style={styles.foodDetails}>
                <p style={styles.foodName}>{item.name}</p>
                <p style={styles.foodMacros}>{item.calories} kcal, {item.protein}g protein</p>
              </div>
              <button style={styles.deleteButton} onClick={() => handleDeleteFood(item._id)}>🗑️</button>
            </li>
          )) : <p style={{color: '#fff', opacity: 0.7, textAlign: 'center'}}>No food logged yet.</p>}
        </ul>
      </div>
      
      <button style={{...styles.button, ...styles.logoutButton}} onClick={onLogout}>Logout</button>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div style={styles.app}>
      {isLoggedIn ? <DashboardPage onLogout={() => setIsLoggedIn(false)} /> : <LoginPage onLogin={() => setIsLoggedIn(true)} />}
    </div>
  );
}

export default App;