import './Home.css';
import BannerRotativo from './BannerRotativo';

function Home(){
    return(
        <div>
          
            <h1>Campeões</h1>
            <BannerRotativo/>
            <p>Bem-Vindo a alguns dos 170+ personagens de Legaue of Legends!</p>
            <img src="/public/Shyvana.png" alt="Shyvana" className="foto-canto" />
            <img src="/public/Poppy.png" alt= "Poppy" className="bia"></img>

        </div>
    );
}
export default Home;