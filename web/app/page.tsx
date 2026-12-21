import FormularioTarefa from "./FormularioTarefa";
import { Suspense } from "react";

interface Tarefa {
  id: number;
  titulo: string;
  feita: boolean;
}

async function ListaTarefas() {
  const resposta = await fetch("http://localhost:3001/tarefas", {
    cache: "no-store",
  });
  const tarefas: Tarefa[] = await resposta.json();

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <li key={tarefa.id}>
          {tarefa.feita ? "✅" : "⬜"} {tarefa.titulo}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Minhas tarefas</h1>
      <FormularioTarefa/>
      <Suspense fallback={<p>Carregando...</p>}>
        <ListaTarefas />
      </Suspense>
    </main>
  );
}