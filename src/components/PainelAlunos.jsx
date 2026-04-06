import './Exercicios.css';

export default function PainelAlunos() {
    const alunos = [
        { id: 1, nome: 'Felipe' },
        { id: 2, nome: 'Ana' },
    ];

    return (
        <div className="exercicio">
            <h2>Painel de Alunos</h2>
            <ul>
                {alunos.map((aluno) => (
                    <li key={aluno.id}>{aluno.nome}</li>
                ))}
            </ul>
        </div>
    );
}
