'use client'
import {useState} from 'react'
import estilos from './Topo.module.css'
import Image from 'next/image'
import Sun from '../../../../public/sun.png'
import Moon from '../../../../public/moon.png'
import Logo from '../../../../public/logo.png'


export default function Topo(props){
    return (
        <header className = {props.mudarEstilo ? estilos.lightMode : estilos.darkMode}>
            <Image src = {Logo} className = {estilos.logo}/>
            <button onClick={props.alterarEstilo} className={estilos.button}>{props.mudarEstilo ? <Image src={Sun} alt = 'sol' className = {estilos.buttonImg}/> : <Image src = {Moon} alt='lua' className = {estilos.buttonImg}/>}</button>
        </header>
    )
}