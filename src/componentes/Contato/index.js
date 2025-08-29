import styles from './Contato.module.css';
import { FaPhoneAlt, FaEnvelope, FaInstagram, FaGithub } from "react-icons/fa";
 
function Contato(){
    return(
        <>
            <p id='contato'></p>

            <section className={styles.contatocontainer}>
                <h2>Contato</h2>
                    <div className={styles.contatoitens}>
                        <div className={styles.contatoitem}>
                            <FaPhoneAlt />
                            <span>+55 (14) 99139-4404</span>
                        </div>
                        <div className={styles.contatoitem}>
                            <FaEnvelope />
                            <span>ravanha.grande@gmail.com</span>
                        </div>
                        <div className={styles.contatoitem}>
                            <FaInstagram />
                            <span>@gui.ravanha</span>
                        </div>
                        <div className={styles.contatoitem}>
                            <FaGithub />
                            <span>github.com/Ravanha</span>
                        </div>
                    </div>
            </section>
        </>
    )
}
 
export default Contato
 