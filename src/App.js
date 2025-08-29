import { BrowserRouter, Routes, Route } from "react-router-dom"
import Menu from "./componentes/Menu"
import Rodape from "./componentes/Rodape"
import PaginaPrincipal from "./paginas/PaginaPrincipal"

function App(){
  return(
      <BrowserRouter>
        <Menu />
      
      <section id="home">
        <PaginaPrincipal />
      </section>

        <Rodape />
      </BrowserRouter>
  )
}

export default App