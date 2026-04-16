const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const courseRoutes = require('./routes/courseRoutes');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Welcome Route
app.get('/', (req, res) => {
  res.json({
    message: '🎓 University Course Management API',
    version: '1.0.0',
    endpoints: {
      createCourse: 'POST /courses',
      getAllCourses: 'GET /courses',
      getCourseById: 'GET /courses/:id',
      updateCourse: 'PUT /courses/:id',
      deleteCourse: 'DELETE /courses/:id',
      searchCourses: 'GET /courses/search?name=xyz&department=CSE',
    },
  });
});

app.use('/courses', courseRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});