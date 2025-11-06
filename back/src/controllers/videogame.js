import repository from "../repository/videogame.js";

const findAll = (req,res) => {
    const videogame = repository.findAll();
    return res.status(200).json(videogame);
}

const findByID = (req,res) => {
    const id = req.params.id;
    const videogame = repository.findByID;
    if (!videogame){
        return res.status(404).json({mesagge: 'Videojuego no encontrado'});
    } else {
        return res.status(200).json(videogame);
    }
}

const createVideogame = (req,res) => {
    const videogame = req.body;
    const newVideogame = repository.createVideogame(videogame);
    return res.status(200).json(newVideogame);
}

const deleteByID = (req,res) => {
    const id = req.params.id;
    const deletedVideogame = repository.deleteByID(id);
    if (!deletedVideogame){
        return res.status(404).json({mesagge: 'Videojuego no encontrado, no se pudo borrar'});
    } else {
        return res.status(200).json(deletedVideogame);
    }
}

const controller = {findAll,findByID,createVideogame,deleteByID}
export default controller;