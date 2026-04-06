import { useState } from 'react';
import './Exercicios.css';

export default function ContadorReativo() {
    const [cliques, setCliques] = useState(0);

    const acionarBotao = () => {
        setCliques((valorAntigo) => valorAntigo + 1);
    };

    return (
        <div className="exercicio">
            <h2>Total de Cliques: {cliques}</h2>
            <button onClick={acionarBotao}>Aumentar</button>
        </div>
    );
}
