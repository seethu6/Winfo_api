const Agent = require('../models/agent.model');

/**
 * POST /api/agents/list
 * Body: { typeofAgent, base, search }
 *  - typeofAgent : category filter (e.g. "Oracle Standard Agents")
 *  - base        : status filter  (e.g. "Knowledge" | "Live" | "Upcoming")
 *  - search      : free-text applied to both typeofAgent and base as query values,
 *                  and also to name / description fields
 */
const listAgents = async (req, res, next) => {
    try {
        const { typeofAgent, base, search } = req.body;

        const filter = {};

        // If a generic search string is provided it is applied to:
        //  1. name / description fields (regex)
        //  2. overwrites typeofAgent and base when they are not separately provided
        const categoryValue = search || typeofAgent;
        const statusValue   = search || base;

        if (categoryValue) {
            filter.category = { $regex: categoryValue, $options: 'i' };
        }

        if (statusValue && !search) {
            // Only apply status filter when it's an explicit base filter (not a generic search)
            filter.status = { $regex: statusValue, $options: 'i' };
        }

        if (search) {
            // Apply free-text search across name and description as well
            filter.$or = [
                { name:        { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { category:    { $regex: search, $options: 'i' } },
                { status:      { $regex: search, $options: 'i' } },
                { tags:        { $regex: search, $options: 'i' } },
            ];
            // Remove the category filter set above when generic search is active
            delete filter.category;
        }

        const agents = await Agent.find(filter).sort({ name: 1 });

        res.status(200).json({
            success: true,
            total: agents.length,
            data: agents,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { listAgents };
