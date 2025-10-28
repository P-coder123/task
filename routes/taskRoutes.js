const express = require('express');
const router = express.Router();
const taskController = require('../controller/taskController');
const { protect } = require('../middleware/authMiddleware');
const validators = require('../utils/validators');


// all tasks routes are protected
router.use(protect);

/**
 * @swagger
 * /create:
 *   post:
 *     summary: create a new task
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               completed:
 *                 type: boolean
 *               owner:
 *                 type: string
 *                 
 *     responses:
 *       201:
 *         description: task created successfully
 */

router.post('/create', validators.taskValidator, taskController.createTask);



/**
 * @swagger
 * /getalltasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       - Admin users see **all tasks**
 *       - Normal users see **only their own tasks**
 *     responses:
 *       200:
 *         description: Successfully fetched tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *                   completed:
 *                     type: boolean
 *                   owner:
 *                     type: string
 *       401:
 *         description: Unauthorized (missing or invalid token)
 */

router.get('/getalltasks', taskController.getTasks);


/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     summary: Get single task by ID
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the task to retrieve
 *     responses:
 *       200:
 *         description: Task retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 title:
 *                   type: string
 *                 description:
 *                   type: string
 *                 completed:
 *                   type: boolean
 *                 owner:
 *                   type: string
 *       403:
 *         description: Forbidden (you don’t own this task)
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized (missing token)
 */
router.get('/:id', taskController.getTask);


/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Update a task by ID
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The task ID to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Updated title"
 *               description:
 *                 type: string
 *                 example: "Updated description"
 *               completed:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 title:
 *                   type: string
 *                 description:
 *                   type: string
 *                 completed:
 *                   type: boolean
 *                 owner:
 *                   type: string
 *       403:
 *         description: Forbidden — you don’t own this task
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized — missing token
 */
router.put('/:id', taskController.updateTask);


/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task by ID
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the task to delete
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Task deleted"
 *       403:
 *         description: Forbidden — you don’t own this task
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized — missing token
 */
router.delete('/:id', taskController.deleteTask);


module.exports = router;