import styles from './Home.module.css'
import minhaFoto from '../../assets/minhaFoto.jpg'

function Home(){
    return(
        <div className={styles.home}>
            <div className={styles.imagens}>
                <img
                    className={styles.minhaFoto}
                    src={minhaFoto}
                    alt='Foto da Ariana Grande'
                />  
            </div>

            <div>
                <h1 className={styles.titulochiqueUm}>Guilherme</h1>
                <h1 className={styles.titulochiqueDois}>Ravanhã</h1>
                <h3 className={styles.subtitulochique}>Bem-Vindo</h3>
            </div>
        </div>
    )
}

export default Home;