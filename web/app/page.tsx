interface Tarefa {
  id: number;
  titulo: string;
  feita: boolean;
}

async function buscarTarefas(): Promise<Tarefa[]> {
  const resposta = await fetch("http://localhost:3001/tarefas", {
    cache: "no-store",
  });
  return resposta.json();
}

export default async function Home() {
  const tarefas = await buscarTarefas();

  return (
    <main style={{padding: 24}}>
      <h1>Minhas tarefas</h1>
      <ul>
        {tarefas.map((tarefas) => (
          <li key={tarefas.id}>
            {tarefas.feita ? "✅" : "⬜"} {tarefas.titulo}
          </li>
        ))}
      </ul>
    </main>
  )
}