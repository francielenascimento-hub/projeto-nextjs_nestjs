import { Suspense } from "react";
import FormularioTarefa from "./FormularioTarefa";
import ItemTarefa from "./ItemTarefa";
import type { Tarefa } from "./ItemTarefa";

async function ListaTarefas() {
  const resposta = await fetch("http://localhost:3001/tarefas", {
    cache: "no-store",
  });
  const tarefas: Tarefa[] = await resposta.json();

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <ItemTarefa key={tarefa.id} tarefa={tarefa}/>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>MINHAS TAREFAS</h1>
      <FormularioTarefa/>
      <Suspense fallback={<p>Carregando...</p>}>
        <ListaTarefas />
      </Suspense>
    </main>
  );
}