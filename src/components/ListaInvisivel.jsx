import './Exercicios.css';

export default function ListaInvisivel() {
    const compras = ['Ovo', 'Leite', 'Pão'];

    return (
        <div className="exercicio">
            <h2>Lista de Compras</h2>
            <ul>
                {compras.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
