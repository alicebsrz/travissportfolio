import { useParams } from 'react-router-dom';
import { processos } from '../data/processos';

export default function ProcessDetails() {
  const { id } = useParams();
  const processo = processos.find(p => p.id === id);

  if (!processo) return <div>Processo não encontrado</div>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-traviss-700">{processo.title}</h1>
      <p>{processo.longDescription}</p>
    </div>
  )
}