import Saudacao from './components/atoms/Saudacao';
import Perfil from './components/atoms/Perfil';
import Contador from './components/molecules/Contador';
import Interruptor from './components/molecules/Interruptor';

function App() {
  return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Atividade Prática de React</h1>
        <hr />

        <section>
          <h2>Questão 1:</h2>
          <Saudacao />
        </section>
        <hr />

        <section>
          <h2>Questão 2:</h2>
          <Perfil nome="Maria" />
          <Perfil nome="João" />
        </section>
        <hr />

        <section>
          <h2>Questão 3:</h2>
          <Contador />
        </section>
        <hr />

        <section>
          <h2>Questão 4:</h2>
          <Interruptor />
        </section>
      </div>
  );
}

export default App;