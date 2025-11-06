import { useEffect, useState } from "react"
import carritoApi from '../../api/carritoApi.js'
import ordenApi from '../../api/ordenApi.js'

const CarritoDeCompras = () => {

    const [itemsCarrito, setItemsCarrito] = useState([])
    const [subtotal, setSubtotal] = useState(0)
    const [name, setName] = useState('')
    const [address, setAddress] = useState('')

    const fetchItemsCarrito = async () => {
        const response = await carritoApi.findAll()
        setItemsCarrito(response.items)
        handleSubtotal(response.items)
    }

    const onLoad = async () => {
        fetchItemsCarrito();
    }

    useEffect(() => {
        onLoad();
    }, [])

    const handleEliminarItem = async (id) => {
        await carritoApi.removeItem(id);
        return fetchItemsCarrito();
    }

    const handleSubtotal = async (items) => {
        const nuevoSubtotal = await items.reduce((suma, item) => suma + item.precio, 0);
        setSubtotal(nuevoSubtotal);
    }

    const handleCompleteOrder = async () => {
        const payload = { items: itemsCarrito, subtotal: subtotal, name, address }

        if (itemsCarrito.length === 0) {
            alert('El carrito está vacio, agregue productos para completar su orden')
            return;
        }

        if (!name || !address) {
            alert('Ingrese sus datos')
            return;
        }

        await ordenApi.addItem(payload);
        alert('Orden creada')
        carritoApi.removeAll()
        setItemsCarrito([]);
        setSubtotal(0);
        setName('');
        setAddress('');



    }

    return (
        <>
            <h1>Cart</h1>
            <h3>Items:</h3>
            {itemsCarrito?.map((item) => {
                return <div key={item.carritoId}>
                    <span>🎵 {item.titulo} - {item.autor} - ${item.precio} <button onClick={() => handleEliminarItem(item.carritoId)}>x</button>
                    </span>
                </div>
            })}
            <hr></hr>
            <h4>Subtotal: $ {subtotal}</h4>
            <hr></hr>
            <pre>Add your name:     <input type="text" style={{ width: 300 }} value={name} onChange={(e) => setName(e.target.value)} /></pre>
            <pre>And address:       <input type="text" style={{ width: 300 }} value={address} onChange={(e) => setAddress(e.target.value)} /></pre>
            <hr></hr>
            <button onClick={handleCompleteOrder}>COMPLETE YOUR ORDER</button>

        </>
    )
}

export default CarritoDeCompras