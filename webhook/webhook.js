import express from 'express';
const router = express.Router();
router.post('/test', (req, res) => {
    console.log('Received webhook:', req.body);
    res.status(200).send('Webhook received');
})
export default router;