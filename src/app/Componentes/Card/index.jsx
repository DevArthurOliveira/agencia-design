import estilos from './Card.module.css'

export default function Card(props){
    return (
        <div className = {props.mudarEstilo ? estilos.lightMode : estilos.darkMode}>
            <div className={estilos.card}>
                <span>{props.data}</span>
                <h3>{props.titulo}</h3>
                <small>{props.empresa}</small>
            </div>
            <p>{props.paragrafo}</p>
        </div>
    )
}