// Step 1: Import required modules
import crypto from 'crypto';

import { PAYCHANGU_WEBHOOK_SECRET } from '../config/env.js';


// Set your webhook secret key (replace with your actual secret key)
const webhookSecret = PAYCHANGU_WEBHOOK_SECRET;

// Step 2: Webhook endpoint to handle requests
const handleWebhook = (req, res) => {
    try {
        // Step 3: Extract the raw request body
        const payload = req.body.toString();

        // Step 4: Retrieve the "Signature" header
        const signature = req.headers['signature'];

        // Step 5: Check if the "Signature" header is missing
        if (!signature) {
            res.status(400).send('Missing signature header');
            return;
        }

        // Step 6: Generate HMAC SHA-256 hash of the payload
        const computedSignature = crypto
            .createHmac('sha256', webhookSecret)
            .update(payload)
            .digest('hex');

        // Step 7: Compare the computed hash with the "Signature" header
        if (computedSignature !== signature) {
            res.status(403).send('Invalid webhook request');
            return;
        }

        // Step 8: Parse and process the webhook data
        const webhookData = JSON.parse(payload);
        console.log('Received valid webhook data:', webhookData);

        // Step 9: Respond to PayChangu with success
        res.status(200).send('Webhook processed successfully');
    } catch (error) {
        // Step 10: Handle errors and respond appropriately
        console.error('Error processing webhook:', error);
        res.status(500).send('Internal Server Error');
    }
};

export default handleWebhook;