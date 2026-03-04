'use client'
import { useState } from "react";
import Topo from "./Componentes/Topo";
import SecaoBanner from "./Componentes/SecaoBanner";
import SecaoExperienciaTrabalho from "./Componentes/SecaoExperienciaTrabalho";
import Rodape from "./Componentes/Rodape";

export default function Home() {
    const [mudarEstilo,setMudarEstilo] = useState(true)
    
    function alterarEstilo(){
        setMudarEstilo(!mudarEstilo)
       } 

  return (
    <div>
      <Topo mudarEstilo = {mudarEstilo} alterarEstilo = {alterarEstilo}/>
      <SecaoBanner/>
      <SecaoExperienciaTrabalho mudarEstilo = {mudarEstilo}/>
      <Rodape mudarEstilo = {mudarEstilo}/>
    </div>
  );
}
