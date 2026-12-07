/**
 * The data behind the Student's lesson page: the course outline, the
 * Student's progress and watch position, the Discussion thread and the quiz.
 * The lesson route's loader and action read and write through here.
 */
export {
  flattenCourseLessons,
  getCourseWithDetails,
  getLessonById,
  getModuleById,
  getUserById,
} from "./lib/course.server";
export {
  calculateWatchProgress,
  getLastWatchPosition,
  getLessonProgress,
  getLessonProgressForCourse,
  markLessonComplete,
  markLessonInProgress,
} from "./lib/progress.server";
export {
  getCommentById,
  getLessonThread,
  renderThread,
} from "./lib/thread.server";
export {
  computeResult,
  getBestAttempt,
  getQuizByLessonId,
  getQuizWithQuestions,
} from "./lib/quiz.server";
