import './App.css'
import { Cachorro } from './models/cachorro';
import { Hamster } from './models/hamster';

function App() {
  const rex = new Cachorro('Rex');
  const hammy = new Hamster('Hammy');

  return (
    <div>
      <p>{rex.emitirSom()}</p>
      <p>{rex.correr()}</p>
      <p>{hammy.emitirSom()}</p>
      <p>{hammy.comerSemente()}</p>
    </div>
  );
}

export default App