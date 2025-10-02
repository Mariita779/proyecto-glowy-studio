import React, { useState } from 'react'

function Reservar() {
  
 
  
  return (
    <div className='agenda'>
        <h2>Agenda Tu Cita En Glowy Studio</h2>
        <h3>Nombre Completo</h3>
      <input type="text"/>

      <h3>Dirección De Residencia</h3>
      <input type="text"/>

      <h3>Número De Teléfono</h3>
      <input type="text" />


       <h4>Selecciona tu cita con el día y la hora que gustes</h4>

            <div className='horarios'>
              <select name="" id="">
                <option value="lunes8am">Lunes:8:00am</option>

                <option value="lunes2pm">Lunes:2:00pm</option>
             
                <option value=""></option>
                <option value="martes10am">Martes:10:00am</option>
                <option value="martes4pm">Martes:4:00pm</option>
                <option value="miércoles10am">Miércoles:10:am</option>
                <option value="miércoles3pm">Miércoles:3:00pm</option>
                <option value="jueves920am">Jueves:9:20am</option>
                <option value="jueves4pm">Jueves:4:00pm</option>
                <option value="viernes1pm">Viernes:1:00pm</option>
                <option value="viernes7pm">Viernes:7:00pm</option>
              </select>
             
         <button className='btn-enviar'>Enviar cita</button>

            </div>
            
        
    </div>
  )
}

export default Reservar