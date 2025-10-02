import React from 'react'
import { Link } from 'react-router-dom'
function Home() {
  
  return (
    <div className="home-container">
        <header className="navbar">
        <Link to="/login">
          <button className="btn-login">Iniciar Sesión</button>
        </Link>
        <Link to="/reservar">
        <button className='btn-reservas'>Reservar</button>
        </Link>
       
      </header>
      <main className="home-main">
        
        <h1 className='home-tittle'>Bienvenidos a GLOWY STUDIO</h1>

       <div className='belleza'>
        <img src="/img/gel x.jpg" alt="uñas" />
        
       </div>
        <p>
           "En GLOWY STUDIO nos especializamos en el cuidado de tus uñas, ofreciendo diseños únicos,
           elegantes y personalizados. Trabajamos con productos de la más alta calidad para que cada
           visita sea una experiencia inolvidable"
           “Un espacio creado para tu bienestar, donde cada detalle cuenta.”

            <br /> <br />
        Tenemos 7 formas de uñas diferentes, desde clásicas temporales hasta tendencias llamativas. Las
        veremos a continuación.
        <div className='tips'>
          <li>Bordes Redondos</li>
          <li>Uñas Cuadradas</li>
          <li>Cuadrada Ovalada</li>
          <li>Almendradas</li>
          <li>Ovaladas</li>
          <li>Bailarína</li>
          <li>Uña Puntiaguda</li>
          “Tu piel merece lo mejor, y en Glowy Studio lo hacemos posible.”
          <div className='serives'>
            <h3>Servivios De Uñas</h3>
            <li>Manicure Clásico</li>
            <li>Manicure Spa</li>
            <li>Uñas gel/Acrílicas</li>
            <li>Decoración de uñas</li>
             “Tu piel merece lo mejor, y en Glowy Studio lo hacemos posible.”

          </div>
         
        </div>
      
        </p>
        
      <footer class="footer">
  <h2 class="">GLOWY SUDIO</h2>
  <p class="">Belleza y cuidado con elegancia</p>
  <p>Email: glowystudio.mari@gmail.com| Tel: +506 86-73-42-23</p>
   <p>Instagram: @mari.studio</p>
  <p>Esperamos tu reserva en Glowy</p>
  <p class="">© 2025 Glowy Studio. Todos los derechos reservados.</p>
  <p>Instagram: @mari.studio</p>
  <p>Esperamos tu reserva en Glowy</p>
</footer>
         
        

      </main>
        
    </div>
  )
}

export default Home