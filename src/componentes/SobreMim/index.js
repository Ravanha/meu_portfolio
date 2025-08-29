import styles from './SobreMim.module.css'
import minhasFotos from '../../assets/muitasFotosMinha.png'

function SobreMim(){
    return(
        <>
        <p id='sobremim'></p>
            <div className={styles.sobrecontainer}>
                <h2 >Sobre mim</h2>
            </div>

            <div className={styles.DivSobreMim}>
                <div className={styles.DivSobreTexto}>
                    <p className={styles.TextoSobreMim}>Olá! Meu nome é Guilherme Ravanhã, tenho 17 anos, sou estudante do SESI e também curso programação pelo SENAI, onde estou desenvolvendo habilidades que me conectam com o futuro e com meu lado mais criativo e lógico.
                    Mas, além da tecnologia, uma das minhas maiores paixões é a música – e, mais especificamente, a Ariana Grande. Não é só uma artista que admiro, mas uma verdadeira inspiração. A forma como ela se expressa, suas letras intensas e vulneráveis, e sua voz inconfundível me acompanham em todos os momentos da vida.
                     Meu álbum favorito dela é Eternal Sunshine, que, para mim, é uma obra-prima emocional. Cada faixa tem sua própria identidade, mas "past life" é a que mais me toca. Essa música me faz refletir sobre sentimentos profundos e fases da vida que moldam quem a gente é, mesmo que fiquem para trás. Ouvir Ariana é mais do que curtir um som – é uma forma de me sentir compreendido, representado e inspirado.
                    Também sou uma pessoa que valoriza o estilo e a identidade. Amo o meu cabelo e acredito que ele é parte da minha expressão pessoal. Gosto de cuidar de mim e de mostrar quem sou com autenticidade, seja na forma como me visto, nas músicas que escuto ou nas conversas que tenho.
                    Estou sempre aberto a novas experiências, a aprender mais, a me expressar com liberdade e, claro, a compartilhar minhas paixões com quem estiver disposto a ouvir – principalmente se for sobre a Ariana Grande!</p>
                </div>

                <div  className={styles.DivMinhasFotos}>
                    <img
                        className={styles.minhasFotos}
                        src={minhasFotos}
                        alt='Minhas Fotos'
                    />  
                </div>     
            </div>
        </>
    )
}

export default SobreMim;

