const express = require('express');
const router = express.Router();
const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  searchCourses,
} = require('../controllers/courseController');

router.get('/search', searchCourses);
router.route('/').post(createCourse).get(getAllCourses);
router.route('/:id').get(getCourseById).put(updateCourse).delete(deleteCourse);

module.exports = router;