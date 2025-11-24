import React, { useState, useEffect } from 'react';
import './BannerBuilds.css';


const imagens = [
  '/public/Lissandra Guia.png',
  '/public/Vladimir Guia.png',
  '/public/Lulu Guia.png',

];

const BannerBuilds = () => {
  const [indiceAtual, setIndiceAtual] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceAtual((prev) => (prev + 1) % imagens.length);
    }, 5000); 

    return () => clearInterval(intervalo);
  }, []);

  const irParaAnterior = () => {
    setIndiceAtual((prev) => (prev - 1 + imagens.length) % imagens.length);
  };

  const irParaProximo = () => {
    setIndiceAtual((prev) => (prev + 1) % imagens.length);
  };

  return (
    <div className="banner-container">
      <img src={imagens[indiceAtual]} alt="Banner Campeão" className="banner-builds" />
      <button className="botao-anterior" onClick={irParaAnterior} aria-label="Imagem anterior">&#10094;</button>
      <button className="botao-proximo" onClick={irParaProximo} aria-label="Próxima imagem">&#10095;</button>
    </div>
  );
}

export default BannerBuilds;