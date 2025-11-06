import { useEffect, useState } from 'react'
import CarritoDeCompras from './components/CarritoDeCompras/CarritoDeCompras'
import Ordenes from './components/Ordenes/Ordenes'
import Modal from './components/Modal/Modal'
import videogameApi from './api/videogameApi'
import carritoApi from './api/carritoApi'
import './App.css'

function App() {
  const [showCart, setShowCart] = useState(false)
  const [showOrdenes, setShowOrdenes] = useState(false)
  const [videogames, setVideoGames] = useState([])

  const fetchVideoGames = async () => {
    try {
      const games = await videogameApi.findAll()
      setVideoGames(games) 
    } catch (error) {
      console.error("Error al cargar los videojuegos:", error)
    }
  }

  useEffect(() => {
    fetchVideoGames();
  }, [])

  const handleAddToCart = async (game) => {
    await carritoApi.addItem(game);
    alert('Videojuego agregado al carrito')
  }
  return (
    <>
      <h1>The Retro Store </h1>
      <p>This is some stuff I have for sale. Feel free to add it to your cart.</p>
      <button onClick={() => setShowCart(!showCart)}>Go to Cart</button>
      &nbsp;<button onClick={() => setShowOrdenes(!showOrdenes)}>Go to Orders</button>
      <h4>Items for sale:</h4>
      <table>
        <thead>
          <tr>
            <th>Cover</th>
            <th>Title</th>
            <th>Console</th>
            <th>Publisher</th>
            <th>Year</th>
            <th>Price</th>
            <th>Country</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {videogames.map((game) => (
            <tr key={game.id}>
              <td><img src={game.cover} style={{width: '80px' , height: '80px'}}/></td>
              <td>{game.titulo}</td>
              <td>{game.consola}</td>
              <td>{game.publisher}</td>
              <td>{game.año}</td> 
              <td>${game.precio.toFixed(2)}</td>
              <td>{game.pais}</td>
              <td>
                <button onClick={()=>handleAddToCart(game)}>Agregar al carrito</button>
                <br />  <br />
              </td>
            </tr>
          ))}
            <td></td>
        </tbody>
        </table>

        {showCart && <Modal onClose={() => setShowCart(false)} Children={CarritoDeCompras}></Modal>}
        {showOrdenes && <Modal onClose={() => setShowOrdenes(false)} Children={Ordenes}></Modal>}
    </>
  )
}

export default App
