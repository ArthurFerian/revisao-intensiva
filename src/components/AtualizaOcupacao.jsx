import { useState } from 'react';

export default function AtualizaOcupacao() {
    const [form, setForm] = useState({ nome: 'Jonas', empresa: '' });

    const alterarEmpresa = () => {
        setForm((estadoAntigo) => ({
            ...estadoAntigo,
            empresa: 'SENAI',
        }));
    };

    return <button onClick={alterarEmpresa}>Mudar Empresa</button>;
}
