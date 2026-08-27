const express = require('express');
const router = express.Router();

const contr = require('../controllers/taskcontrollers');

router.get('/',contr.getAll);
router.post('/',contr.create);
router.put('/:id',contr.update);
router.delete('/:id',contr.delete);

module.exports = router;