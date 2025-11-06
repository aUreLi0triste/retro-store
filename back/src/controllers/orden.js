import repository from "../repository/orden.js";

const findAll = (req, res) => {
    const orden  = repository.findAll();

    return res.status(200).json(orden);
}

const findByID = (req,res) => {
    const id = req.params.id;
    const ordenEncontrada = repository.findByID(id);
    return res.status(200).json(ordenEncontrada);
}

const createOrden = (req,res) => {
    const ordenes = req.body;
    const nuevaOrden = repository.createOrden(ordenes);
    return res.status(201).send(nuevaOrden);
}

const deleteByID = (req,res) => {
    const id = req.params.id;
    const ordenEliminada = repository.deleteByID(id);
    if(!ordenEliminada){
        return res.status(404).json({message: 'Orden no encontrada'});
    } else {
        return res.status(200).json(ordenEliminada);
    }
    
}

const controller = {findAll,findByID,createOrden,deleteByID};
export default controller;