const {Router} = require('express');
const controllers = require('../controllers');

const router = Router();

router.get('/', (req, res) => res.send('Welcome'))

router.post('/plantas', controllers.createPlanta);
router.get('/plantas', controllers.getAllPlanta);

module.exports = router;
