import { Injectable } from '@nestjs/common';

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
}

