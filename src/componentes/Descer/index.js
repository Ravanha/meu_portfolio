import { useEffect, useState } from "react";
import styles from './Descer.module.css'

    

function Descer(){ 

    const [hidden, setHidden] = useState(false);
    
  
    useEffect(() => {
      const handleScroll = () => {
        const scrolled = window.innerHeight + window.scrollY;
        const documentHeight = document.body.offsetHeight;
  
        if (scrolled >= documentHeight - 50) {
          setHidden(true); // chegou no final → some
        } else {
          setHidden(false); // se não, aparece
        }
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return(
            <div className={styles.home}>
                <div className={`${styles.scrolldown} ${hidden ? styles.hidden : ""}`}>
                    ⬇ Desça para ver mais
                </div>
            </div> 
    )

}

export default Descer