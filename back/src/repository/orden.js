import ordenes from '../models/orden.js'

let nextID = ordenes.length + 1;

const findAll = () => {
    return ordenes;
}

const findByID = (id) =>{
    const ordenEncontrada = ordenes.find(o => o.id == id);
    return ordenEncontrada;
}

const createOrden = (orden) =>{
    const nuevaOrden = {...orden,id:nextID++};
    ordenes.push(nuevaOrden)
    return nuevaOrden;
}

const deleteByID = (id) => {
    const index = ordenes.findIndex(o => o.id == id);
    if (index > -1){
        ordenes.splice(index,1);
        return true;
    } else {
        return false;
    }
}

const repository = {findAll, findByID, createOrden, deleteByID};
export default repository;

