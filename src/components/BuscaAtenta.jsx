import { useState, useEffect } from 'react';

export default function BuscaAtenta() {
    const [termo, setTermo] = useState('Martelo');

    useEffect(() => {
        fetch(`https://loja.com/produtos?q=${termo}`).then(() => {
            // Simulação de efeito de busca
        });
    }, [termo]);

    return <input value={termo} onChange={(e) => setTermo(e.target.value)} />;
}
