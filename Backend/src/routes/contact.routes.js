const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const contactRouter = express.Router()
const {createContact} = require('../controllers/auth.controller')

contactRouter.post('/',authMiddleware,createContact)

module.exports = contactRouter