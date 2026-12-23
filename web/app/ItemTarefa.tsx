"use client";

import { useRouter } from "next/navigation";

export interface Tarefa {
  id: number;
  titulo: string;
  feita: boolean;
}

export default function ItemTarefa({ tarefa }: { tarefa: Tarefa }) {
  const router = useRouter();

  async function alternar() {
    await fetch(`http://localhost:3001/tarefas/${tarefa.id}`, {
      method: "PATCH",
    });
    router.refresh();
  }

  async function remover() {
    await fetch(`http://localhost:3001/tarefas/${tarefa.id}`, {
      method: "DELETE",
    });
    router.refresh();
  }

  return (
    <li style={{ margin: "6px 0" }}>
      <button onClick={alternar} style={{ marginRight: 8 }}>
        {tarefa.feita ? "✔" : "▢"}
      </button>
      <span style={{ textDecoration: tarefa.feita ? "line-through" : "none" }}>
        {tarefa.titulo}
      </span>
      <button onClick={remover} style={{ marginLeft: 8 }}>
        🗑
      </button>
    </li>
  );
}