import Image from "next/image";
import estilos from './Rodape.module.css'
import Logo from '../../../../public/logo.png'
import Facebook from '../../../../public/facebook.png'
import Google from '../../../../public/google.png'
import Twitter from '../../../../public/twitter.png'
import Linkedin from '../../../../public/linkedin.png'
import Behance from '../../../../public/behance.png'
import Dribble from '../../../../public/dribble.png'

export default function Rodape(props) {
    return (
        <footer className={props.mudarEstilo ? estilos.lightMode : estilos.darkMode}>
            <div className={estilos.primeiraDiv}>
                <div className={estilos.divTexto}>
                    <Image src={Logo} alt="logo" />
                    <p> Ajudamos a criar uma personalidade digital construindo sua marca no ambiente online utilizando estratégias,
                        ferramentas e tecnologias personalizadas.
                    </p>
                </div>

                <div className={estilos.divImagem}>
                    <Image src={Facebook} alt="Facebook" className={estilos.RedesSociais} />
                    <Image src={Twitter} alt="Twitter" className={estilos.RedesSociais} />
                    <Image src={Linkedin} alt="Linkedin" className={estilos.RedesSociais} />
                    <Image src={Dribble} alt="Dribble" className={estilos.RedesSociais} />
                    <Image src={Behance} alt="Behance" className={estilos.RedesSociais} />
                    <Image src={Google} alt="Google" className={estilos.RedesSociais} />
                </div>
            </div>


            <div className={estilos.divCopy}>
                <p>Copyright 2025 © <span>Arthur Oliveira</span></p>
            </div>
        </footer>
    )
}