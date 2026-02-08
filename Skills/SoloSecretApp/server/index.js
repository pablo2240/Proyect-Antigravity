const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authReq');
const userRoutes = require('./routes/userReq');
const secretsRoutes = require('./routes/secretsReq');
const interactionsRoutes = require('./routes/interactionsReq');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/secrets', secretsRoutes);
app.use('/api/interactions', interactionsRoutes);

app.get('/', (req, res) => {
  res.send('Solo Secret API Running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
