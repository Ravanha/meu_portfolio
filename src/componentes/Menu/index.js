import styles from './Menu.module.css'


function Menu(){

    return (
        <header className={styles.menuheader}>
            <div className={styles.menucontainer}>
                <nav className={styles.menunav}>
                    <a href="#home">Home</a>
                    <a href="#sobremim">Sobre Mim</a>
                    <a href='#projetos'>Projetos</a>
                    <a href='#arianagrande'>Ariana Grande</a>
                    <a href='#contato'>Contato</a>
                </nav>
            </div>
        </header>
    )
}
 
export default Menu