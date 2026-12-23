import { Injectable, NotFoundException } from '@nestjs/common';

export interface Tarefa {
    id: number;
    titulo: string;
    feita: boolean;
}

@Injectable()
export class TarefasService {
    private tarefas: Tarefa[] = [
        {id: 1, titulo: 'Estudar JavaScripts', feita: true},
        {id: 2, titulo: 'Criar a API', feita: false},
        {id: 3, titulo: 'Criar interface Next e integrar a API do Nest', feita: false},
    ];

    listarTodas(): Tarefa[] {
        return this.tarefas;
    }

    criar(titulo: string): Tarefa {
        const nova: Tarefa = {
            id: Math.max(0, ...this.tarefas.map((t) => t.id)) + 1,
            titulo,
            feita: false,
        };
        this.tarefas.push(nova);
        return nova;
    }

    alternar(id: number): Tarefa {
        const tarefa = this.tarefas.find((t) => t.id === id);
        if (!tarefa) {
            throw new NotFoundException('Tarefa não encontrada');
        }
        tarefa.feita = !tarefa.feita;
        return tarefa;
    }

    remover(id: number): void {
        const indice = this.tarefas.findIndex((t) => t.id === id);
        if (indice === -1) {
            throw new NotFoundException('Tarefa não encontrada');
        }
        this.tarefas.splice(indice, 1);
    }
}

