const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Agent name is required'],
            trim: true,
        },
        category: {
            type: String,
            required: [true, 'Agent category is required'],
            enum: [
                'Oracle Standard Agents',
                'Oracle Custom Agents',
                'Oracle EBS Agents',
                'Salesforce Agents',
                'Custom Built Agents',
            ],
        },
        status: {
            type: String,
            required: [true, 'Agent status is required'],
            enum: ['Knowledge', 'Live', 'Upcoming'],
        },
        tags: {
            type: [String],
            default: [],
        },
        description: {
            type: String,
            required: [true, 'Agent description is required'],
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

// Text index for full-text search on name and description
agentSchema.index({ name: 'text', description: 'text' });

const Agent = mongoose.model('Agent', agentSchema);

module.exports = Agent;
