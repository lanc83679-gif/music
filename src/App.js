import { useState, useEffect } from "react"; 
// Traemos herramientas para guardar datos y hacer cosas automáticas.
import Login from "./components/Login";       
// Traemos la pantalla para iniciar sesión.
import Register from "./components/Register"; 
// Traemos la pantalla para registrarse.
import AdminPanel from "./components/AdminPanel"; 
// Traemos la pantalla que verá el administrador.
import UserPanel from "./components/UserPanel";     
// Traemos la pantalla que verá un usuario normal.
function App() { 
  // Aquí empieza toda la aplicación.
  const [user, setUser] = useState(null);
  // Guardamos quién está conectado. Si no hay nadie, queda en "null".
  const [page, setPage] = useState("login");
  // Guardamos qué pantalla mostrar: login o registro.
  // Cuando la app inicia, revisamos si ya había un usuario guardado.
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    // Buscamos al usuario en la memoria del navegador.
    if (storedUser) setUser(storedUser);
    // Si lo encontramos, lo ponemos como usuario conectado.
  }, []); 
  // Se ejecuta solo una vez al iniciar.
  // Cada vez que el usuario cambie (inicia o cierra sesión)
  // lo guardamos o lo borramos de la memoria del navegador.
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    // Si hay usuario, lo guardamos para que no se pierda.
    else localStorage.removeItem("user");
    // Si no hay, lo borramos.
  }, [user]); 
  // Esto se ejecuta cada vez que "user" cambia.
  // Función para cerrar sesión
  const handleLogout = () => {
    setUser(null);
    // Quitamos al usuario actual.
    localStorage.removeItem("user");
    // Lo borramos de la memoria del navegador.
  };
  // Estilos para que la pantalla inicial se vea bonita.
  const appStyle = {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    backgroundColor: "#121212",
    minHeight: "100vh",
    color: "white",
    padding: "50px",
  };
  // Si NO hay usuario conectado, mostramos login o registro.
  if (!user) {
    return (
      <div style={appStyle}>
        <h1 style={{ color: "#1DB954", fontSize: "48px", marginBottom: "40px" }}>
          Spoty Clon
        </h1>
        {/* Título de la app */}
        {page === "login" ? (
          // Si la página actual es "login", mostramos el login.
          <>
            <Login setUser={setUser} />
            {/* Pantalla para iniciar sesión */}
            <p>
              ¿No tienes cuenta?{" "}
              {/* Texto para cambiar a registro */}
              <button
                onClick={() => setPage("register")}
                // Cuando se hace clic, cambiamos a la pantalla de registro.
                style={{
                  color: "#1DB954",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                }}
              >
                Regístrate
              </button>
            </p>
          </>
        ) : (
          // Si la página NO es login, significa que es registro.
          <>
            <Register />
            {/* Pantalla para crear una cuenta */}
            <p>
              ¿Ya tienes cuenta?{" "}
              {/* Texto para volver a iniciar sesión */}

              <button
                onClick={() => setPage("login")}
                // Cuando se hace clic, volvemos al login.

                style={{
                  color: "#1DB954",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                }}
              >
                Iniciar Sesión
              </button>
            </p>
          </>
        )}
      </div>
    );
  }


  // Si SÍ hay usuario conectado, mostramos su panel correspondiente.
  return (
    <div style={{ backgroundColor: "#121212", minHeight: "100vh" }}>
      {user.role === "admin" ? (
        // Si es administrador, mostramos el panel del administrador.

        <AdminPanel user={user} onLogout={handleLogout} />
      ) : (
        // Si no es administrador, mostramos el panel de usuario.

        <UserPanel user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
// Permitimos que este archivo pueda ser usado por React.
