import { useState } from 'react';
import './Exercicios.css';

export default function BuscaSegura() {
    const [termo, setTermo] = useState('');

    return (
        <div className="exercicio">
            <h2>Busca Segura</h2>
            <input
                type="text"
                value={termo}
                onChange={(evento) => setTermo(evento.target.value)}
                placeholder="Digite para buscar..."
            />
        </div>
    );
}
