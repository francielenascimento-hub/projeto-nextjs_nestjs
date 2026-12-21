"use client";

import {useState} from "react";
import type {FormEvent} from "react";
import {useRouter} from "next/navigation";

export default function FormularioTarefa() {
    const [titulo, setTitulo] = useState("");
    const router = useRouter();

    async function enviar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        if (titulo.trim() === "") return;

        await fetch("http://localhost:3001/tarefas", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({titulo}),
        });

        setTitulo("");
        router.refresh();
    }

    return (
        <form onSubmit={enviar} style={{margin: "16px 0"}}>
            <input value={titulo} onChange={(evento) => setTitulo(evento.target.value)} placeholder="Nova tarefa" style={{color: "black", background: "white", padding: 6, marginRight: 8}}/>
            <button type="submit">Adicionar</button>
        </form>
    );
}

