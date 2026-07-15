import { useState } from 'react';

function Contador() {
    const [numero, setNumero] = useState(0);

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <h3>Contador: {numero}</h3>
            <button onClick={() => setNumero(numero + 1)}>+1</button>
        </div>
    );
}

export default Contador;