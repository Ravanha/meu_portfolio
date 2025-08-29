import styles from './Projeto.module.css'
import Card from "../../componentes/Card";
import { useEffect, useState } from "react";

function Projetos(){

    const [repositorios, setRepositorios] = useState([]) 

    useEffect(()=> {
        const buscaRepositorio = async() => {
            const resposta = ( await fetch('https://api.github.com/users/Ravanha/repos'));
            const dados = await resposta.json();
            setRepositorios(dados)
        }
        buscaRepositorio()
    }, [])

    return(
        <>
        <p id='projetos'></p>
        <div>
            <div className={styles.sobrecontainer}>
                <h2 >Projetos</h2>
            </div>

            <section className={styles.projeto}>
                {
                    repositorios.length > 0 ? (
                        <section className={styles.lista}>
                            {
                                repositorios.map((repos) => (
                                    <Card
                                        key={repos.id}
                                        titulo={repos.name}
                                        descricao={repos.description}
                                        url={repos.html_url}
                                    />
                                ))
                            }
                        </section>
                    ) : (
                        <p>Carregando Repositórios...</p>
                    )
                }
            </section>
        </div>
        </>
    )
}

export default Projetos;