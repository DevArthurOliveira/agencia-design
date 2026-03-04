import Image from 'next/image'
import Banner from '../../../../public/banner.jpg'
import estilos from './Banner.module.css'

export default function SecaoBanner(){
    return (
        <section className = {estilos.banner}>
            <div className = {estilos.backImg}>
                
            </div>
            <div className = {estilos.divTexto}>

                <p>BRANDING / UI / UX / TECNOLOGIA</p>
                <h2>Agência de Branding</h2>
                <span>e design digital</span>
                               
            </div>
        </section>
    )
}