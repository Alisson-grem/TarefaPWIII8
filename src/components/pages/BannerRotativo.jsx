import React, { useState, useEffect } from 'react';
import './BannerRotativo.css';


const imagens = [
  '/public/campeao1.png',
  '/public/campeao2.png',
  '/public/campeao3.png',
  '/public/campeao4.png',
  '/public/campeao5.png',
  '/public/campeao6.png',
  '/public/campeao7.png',
  '/public/campeao8.png',
  '/public/campeao9.png',
  '/public/campeao10.png',
  '/public/campeao11.png',
  '/public/campeao12.png',
  '/public/campeao13.png',
  '/public/campeao14.png',

];

const BannerRotativo = () => {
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
      <img src={imagens[indiceAtual]} alt="Banner Campeão" className="banner-imagem" />
      <button className="botao-anterior" onClick={irParaAnterior} aria-label="Imagem anterior">&#10094;</button>
      <button className="botao-proximo" onClick={irParaProximo} aria-label="Próxima imagem">&#10095;</button>
    </div>
  );
}

export default BannerRotativo;