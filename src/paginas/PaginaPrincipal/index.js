import SobreMim from 'componentes/SobreMim'
import Home from 'componentes/Home';
import Projetos from 'componentes/Projetos';
import ArianaGrande from 'componentes/ArianaGrande';
import Descer from 'componentes/Descer';   
import Contato from 'componentes/Contato';

function PaginaPrincipal(){ 
    return(
        <>
            <Descer />
            <Home />
            <SobreMim />
            <Projetos />
            <ArianaGrande /> 
            <Contato />   
        </>
    )
}

export default PaginaPrincipal;