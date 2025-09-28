const router = require('express').Router();
const { getMsgsByThreadId, addNewMessage } = require('../BLs/messagesBL.js');

router.get('/:threadId', async (req, res) => {
    const { threadId } = req.params;
    let response = await getMsgsByThreadId(threadId);
    if (typeof response == 'string') {
        res.status(400).send(response);
    } else {
        res.send(response);
    }
});

router.post('/', async (req, res) => {
    const msg = req.body;
    let response = await addNewMessage(msg);
    res.send(response);
});

module.exports = router;