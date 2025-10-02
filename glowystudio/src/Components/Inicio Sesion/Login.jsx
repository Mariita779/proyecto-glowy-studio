import React, { useState } from 'react'

function Login() {
   const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

   
    if (usuario === "admin" && password === "1234") {
      alert("Bienvenida a Glowy Studio");
    } else {
      alert("Porfavor, llenar los espacio");
    }
    }
  
  return (
    <div className='login-container'>
        <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin}>
        <label>Usuario</label>
        <input
          type="text"
          placeholder="Escribe tu usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        <br /><br />

        <label>Contraseña</label>
        <input
          type="password"
          placeholder="Escribe tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit" className="btn-enviar">Ingresar</button>
      </form>
    </div>
  )
}

export default Login