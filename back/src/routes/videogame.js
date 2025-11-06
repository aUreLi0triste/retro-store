import express from 'express'
import controller from "../controllers/videogame.js";

const routes = express.Router()

routes.get('/', controller.findAll ) 
routes.post('/item', controller.createVideogame)
routes.delete('/:id', controller.deleteByID)

export default routes

