import express from 'express'
import controller from "../controllers/orden.js";

const routes = express.Router()

routes.get('/', controller.findAll ) 
routes.post('/', controller.createOrden )
routes.delete('/:id', controller.deleteByID)

export default routes

