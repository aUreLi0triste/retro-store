import videogames from '../models/videogame.js'

let nextID = videogames.length +1;

const findAll = () => {
    return videogames;
}

const findByID = (id) => {
    const videogameFound = videogames.find(v => v.id == id);
    return videogameFound;
}

const createVideogame = (videogame) => {
    const newVideogame = {...videogame,id:nextID};
    videogames.push(newVideogame);
    return newVideogame;
}

const deleteByID = (id) => {
    const index = videogames.findIndex(v => v.id == id);
    if (index > -1){
        videogames.splice(index,1);
        return true;
    } else {
        return false; 
    }
}

const updateVideogame = (id,newData) => {
    const index = videogames.findIndex(v => v.id == id);
    if (index === -1) {
        return null; 
    }
    videoGames[index] = { ...videoGames[index], ...newData, id: id };
    return videoGames[index];
}

const repository = {findAll,findByID,createVideogame,deleteByID,updateVideogame}
export default repository;