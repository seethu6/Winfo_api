const express = require('express');
const router = express.Router();
const { listAgents } = require('../controllers/agent.controller');

/**
 * @swagger
 * tags:
 *   name: Agents
 *   description: WinfoAgents endpoints
 */

/**
 * @swagger
 * /api/agents/list:
 *   post:
 *     summary: Retrieve a filtered list of agents
 *     tags: [Agents]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               typeofAgent:
 *                 type: string
 *                 description: Filter by agent category
 *                 example: Oracle Standard Agents
 *               base:
 *                 type: string
 *                 description: Filter by agent status (Knowledge | Live | Upcoming)
 *                 example: Live
 *               search:
 *                 type: string
 *                 description: >
 *                   Generic search term passed as value for both typeofAgent and base lookups.
 *                   Also searched across name, description, tags.
 *                 example: planning
 *     responses:
 *       200:
 *         description: List of agents matching the filters
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 total:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       category:
 *                         type: string
 *                       status:
 *                         type: string
 *                       tags:
 *                         type: array
 *                         items:
 *                           type: string
 *                       description:
 *                         type: string
 */
router.post('/list', listAgents);

module.exports = router;
