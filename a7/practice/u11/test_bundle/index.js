/* A7 Unit 11 Test: the site's bundle (practice/kit/exam/build_exam.py; do not edit — build it again). */
'use strict';
/* the unit as bank.js makes it on the practice page, to judge a lesson test's items (they carry their keys: no bank is loaded) */
function lessonUnit() {
  const U = require('./u11/unit.js'), w = { Unit: Object.assign({}, U, { view: Object.assign({}, U.view), judge: Object.assign({}, U.judge) }),
    CADENCE_BANK: { lessons: {} }, CADENCE_MAP: { order: [], lessons: {} }, Kit: Object.assign({}, require('./kit/core.js')) };
  require('./kit/bank_node.js')(w, undefined);
  return w.Unit;
}
module.exports = { course: "a7", unit: 11, cv: 1, kit: "705045efbf23",
  U: require('./u11/unit.js'), server: require('./kit/exam/server.js'), pack: require('./kit/pack.js'),
  UL: lessonUnit(), lessons: [{"scope": "lesson-11.01", "code": "11.01", "title": "Equations with like terms and the distributive property", "name": "Lesson 11.01 · Equations with like terms and the distributive property", "day": false}, {"scope": "lesson-11.02", "code": "11.02", "title": "Variables on both sides", "name": "Lesson 11.02 · Variables on both sides", "day": false}, {"scope": "lesson-11.03", "code": "11.03", "title": "One, none, infinitely many solutions", "name": "Lesson 11.03 · One, none, infinitely many solutions", "day": false}, {"scope": "lesson-11.04", "code": "11.04", "title": "Multi-step equations", "name": "Lesson 11.04 · Multi-step equations", "day": false}, {"scope": "lesson-11.05", "code": "11.05", "title": "Systems: which points are solutions", "name": "Lesson 11.05 · Systems: which points are solutions", "day": false}, {"scope": "lesson-11.06", "code": "11.06", "title": "how many solutions", "name": "Lesson 11.06 · how many solutions", "day": false}, {"scope": "lesson-11.05+06", "code": "11.05+06", "title": "Systems: which points are solutions; how many solutions", "name": "Lessons 11.05–06 · Systems: which points are solutions; how many solutions", "day": true}, {"scope": "lesson-11.07", "code": "11.07", "title": "Solving systems by graphing", "name": "Lesson 11.07 · Solving systems by graphing", "day": false}, {"scope": "lesson-11.08", "code": "11.08", "title": "Systems in context (approximate solutions)", "name": "Lesson 11.08 · Systems in context (approximate solutions)", "day": false}] };
