import styles from './ArianaGrande.module.css'
import arianaGrande from '../../assets/arianaGrande.jpg'
import euAri from '../../assets/EuAri.jpg'

function ArianaGrande(){
    return(
        <>
        <p id='arianagrande'></p>
            <div className={styles.sobrecontainer}>
                    <h2 >Ariana Grande</h2>
            </div>

            <div className={styles.imagemEuAri}>
                <img
                    className={styles.euAri}
                    src={euAri}
                    alt='Foto da Ariana Grande'
                /> 
            </div>

            <div className={styles.sobrecontainer}>
                    <h4 >Meu amor por ela</h4>
            </div>

            <div className={styles.homeDois}>

                <div className={styles.imagens}>
                    <img
                            className={styles.arianaGrande}
                            src={arianaGrande}
                            alt='Foto da Ariana Grande'
                        />  
                </div>

                <div className={styles.divAriana}> 

                    <p className={styles.TextoSobreAriana}>A Ariana Grande é muito mais do que uma cantora para mim, ela é parte essencial da minha vida. Suas músicas são meu refúgio, meu abrigo nos momentos difíceis e minha companhia nos dias de alegria. Cada vez que ouço sua voz, sinto que encontro um pedaço de mim mesmo ali, porque ela consegue traduzir sentimentos que muitas vezes eu não consigo expressar em palavras. O álbum Eternal Sunshine é o meu favorito exatamente por isso: cada faixa parece conversar diretamente comigo, como se a Ari soubesse exatamente o que se passa dentro do meu coração.

                        Entre todas as músicas, Past Life é a que mais me toca. Ela me faz refletir sobre tudo o que já vivi, sobre perdas, mudanças e sobre a beleza dos recomeços. Sempre que a escuto, sinto como se Ariana estivesse me lembrando de que, mesmo nos momentos mais difíceis, há sempre a chance de renascer e escrever um novo capítulo. Essa canção me acolhe, me dá esperança e me mostra que não estou sozinho nas minhas emoções.

                        Ser fã da Ariana vai muito além de admirar sua voz impecável ou sua presença nos palcos. É sentir sua autenticidade, sua vulnerabilidade e sua força me inspirando todos os dias. Ela me motiva a acreditar nos meus sonhos, a ser fiel a quem eu sou e a nunca desistir, mesmo quando as coisas parecem desmoronar. Ariana me ensina, através de sua arte, que ser sensível não é fraqueza, e sim uma forma poderosa de ser humano.

                        Por isso, o amor que sinto por ela é muito maior do que uma simples admiração de fã. Ela é uma inspiração, uma luz e um conforto constante na minha vida. Ariana Grande é eterna para mim, e Eternal Sunshine é a prova de como sua música pode tocar tão fundo e transformar completamente quem a escuta.</p>
                </div>
            </div>
        </>
    )
}

export default ArianaGrande;