/**
 * Seed script — inserts all WinfoAgent dummy records into MongoDB.
 * Run with:  node src/seeds/agent.seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Agent = require('../models/agent.model');

const agentData = [
    // ── Oracle Standard Agents ──────────────────────────────────────────────
    {
        name: 'Planning Measure Expression Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with planning measure expressions. The knowledge for this agent covers all aspects of planning measures.',
    },
    {
        name: 'Planning Cycle Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with planning cycles. The knowledge for this agent covers planning cycle management and optimization.',
    },
    {
        name: 'Planning Order Release Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with planning order releases. The knowledge covers order release processes and workflows.',
    },
    {
        name: 'B2B Message Processor',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Analyzes additional document types for B2B message processing and integration workflows.',
    },
    {
        name: 'Inventory Aging Advisor',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Provides advice on inventory aging. The knowledge covers aging analysis and remediation strategies.',
    },
    {
        name: 'Inventory Reservation Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with inventory reservations. The knowledge covers reservation management and allocation.',
    },
    {
        name: 'Cycle Count Analysis Advisor',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Provides analysis for cycle counts. The knowledge for this agent covers cycle counting methodologies.',
    },
    {
        name: 'Stock Location Advisor',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Advises on stock locations. The knowledge for this agent covers warehouse slotting and optimization.',
    },
    {
        name: 'Fulfillment Processing Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with fulfillment processing and order management across various channels.',
    },
    {
        name: 'Receipt Creation Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with receipt creation and management. Covers all aspects of receiving processes.',
    },
    {
        name: 'Inventory Organization Update Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with updating inventory organization settings and configurations.',
    },
    {
        name: 'Recalls Curation Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with curating recalls. The knowledge covers product recall processes and compliance.',
    },
    {
        name: 'Maintenance Work Order Cost Estimation Advisor',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Advises on cost estimation for maintenance work orders and asset management.',
    },
    {
        name: 'Supplier Accruals Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with supplier accruals and accounts payable processes.',
    },
    {
        name: 'Procurement Contract Advisor',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Provides guidance on procurement contracts, terms, and compliance requirements.',
    },
    {
        name: 'Demand Forecasting Assistant',
        category: 'Oracle Standard Agents',
        status: 'Knowledge',
        tags: ['SCM', '26A'],
        description:
            'Assists with demand forecasting and supply chain planning optimization.',
    },
    {
        name: 'Purchase Order Management Agent',
        category: 'Oracle Standard Agents',
        status: 'Live',
        tags: ['SCM', '26A'],
        description:
            'Manages purchase orders end-to-end from creation to fulfillment and closure.',
    },
    {
        name: 'Warehouse Management Advisor',
        category: 'Oracle Standard Agents',
        status: 'Live',
        tags: ['WMS', '26A'],
        description:
            'Provides comprehensive warehouse management guidance and process optimization.',
    },

    // ── Oracle Custom Agents ─────────────────────────────────────────────────
    {
        name: 'Custom Pricing Engine Agent',
        category: 'Oracle Custom Agents',
        status: 'Knowledge',
        tags: ['OCC', '26A'],
        description:
            'Custom pricing engine that handles complex pricing rules and customer-specific pricing.',
    },
    {
        name: 'Order Orchestration Assistant',
        category: 'Oracle Custom Agents',
        status: 'Knowledge',
        tags: ['OOM', '26A'],
        description:
            'Orchestrates complex order management workflows across multiple systems.',
    },
    {
        name: 'Customer Returns Processor',
        category: 'Oracle Custom Agents',
        status: 'Knowledge',
        tags: ['CX', '26A'],
        description:
            'Processes customer returns and manages reverse logistics workflows efficiently.',
    },
    {
        name: 'Revenue Recognition Agent',
        category: 'Oracle Custom Agents',
        status: 'Upcoming',
        tags: ['FIN', '26A'],
        description:
            'Automates revenue recognition calculations based on ASC 606 compliance requirements.',
    },

    // ── Oracle EBS Agents ────────────────────────────────────────────────────
    {
        name: 'EBS Financial Reconciliation Agent',
        category: 'Oracle EBS Agents',
        status: 'Knowledge',
        tags: ['EBS', 'R12'],
        description:
            'Reconciles financial data across Oracle EBS modules including GL, AP, and AR.',
    },
    {
        name: 'EBS Payroll Processing Assistant',
        category: 'Oracle EBS Agents',
        status: 'Knowledge',
        tags: ['EBS', 'R12'],
        description:
            'Assists with payroll processing and HR module management in Oracle EBS.',
    },
    {
        name: 'EBS Inventory Control Agent',
        category: 'Oracle EBS Agents',
        status: 'Knowledge',
        tags: ['EBS', 'R12'],
        description:
            'Controls and manages inventory transactions and valuations in Oracle EBS.',
    },
    {
        name: 'EBS Fixed Assets Manager',
        category: 'Oracle EBS Agents',
        status: 'Upcoming',
        tags: ['EBS', 'R12'],
        description:
            'Manages fixed assets lifecycle including additions, transfers, and disposals.',
    },

    // ── Salesforce Agents ────────────────────────────────────────────────────
    {
        name: 'Lead Scoring Intelligence Agent',
        category: 'Salesforce Agents',
        status: 'Knowledge',
        tags: ['CRM', 'SF'],
        description:
            'Intelligently scores leads based on behavioral and demographic data patterns.',
    },
    {
        name: 'Opportunity Pipeline Advisor',
        category: 'Salesforce Agents',
        status: 'Knowledge',
        tags: ['CRM', 'SF'],
        description:
            'Provides insights and recommendations for managing sales opportunity pipelines.',
    },
    {
        name: 'Customer 360 Insights Agent',
        category: 'Salesforce Agents',
        status: 'Live',
        tags: ['CRM', 'SF'],
        description:
            'Delivers comprehensive 360-degree customer insights from Salesforce data.',
    },
    {
        name: 'Service Case Resolution Agent',
        category: 'Salesforce Agents',
        status: 'Knowledge',
        tags: ['SVC', 'SF'],
        description:
            'Assists service agents in resolving customer cases faster with AI-powered suggestions.',
    },

    // ── Custom Built Agents ──────────────────────────────────────────────────
    {
        name: 'ESG Compliance Monitor',
        category: 'Custom Built Agents',
        status: 'Knowledge',
        tags: ['ESG', 'Custom'],
        description:
            'Monitors environmental, social, and governance compliance across operations.',
    },
    {
        name: 'AI Document Extractor',
        category: 'Custom Built Agents',
        status: 'Knowledge',
        tags: ['NLP', 'Custom'],
        description:
            'Extracts structured data from unstructured documents using advanced AI techniques.',
    },
    {
        name: 'Anomaly Detection Agent',
        category: 'Custom Built Agents',
        status: 'Live',
        tags: ['ML', 'Custom'],
        description:
            'Detects anomalies in business data streams and alerts stakeholders in real-time.',
    },
    {
        name: 'Multi-ERP Integration Agent',
        category: 'Custom Built Agents',
        status: 'Upcoming',
        tags: ['INT', 'Custom'],
        description:
            'Integrates data across multiple ERP systems with intelligent mapping and transformation.',
    },
];

const seed = async () => {
    await connectDB();

    // Clear existing agents before seeding
    await Agent.deleteMany({});
    console.log('Cleared existing agents.');

    const inserted = await Agent.insertMany(agentData);
    console.log(`Seeded ${inserted.length} agents successfully.`);

    await mongoose.disconnect();
    console.log('Database connection closed.');
};

seed().catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
