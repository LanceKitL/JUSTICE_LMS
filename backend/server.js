const express = require('express');
const connectDB = require("./db");
const authRoutes = require('./Routes/auth')
const userRoutes = require('./Routes/user')

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/user', userRoutes);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})