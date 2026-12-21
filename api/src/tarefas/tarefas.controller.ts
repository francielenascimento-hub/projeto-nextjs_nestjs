import { Body, Controller, Get, Post } from '@nestjs/common';
import { TarefasService } from './tarefas.service.js';

@Controller('tarefas')
export class TarefasController {
    constructor(private readonly tarefasService: TarefasService) {}

    @Get()
    listar() {
        return this.tarefasService.listarTodas();
    }

    @Post()
    criar(@Body() dados: {titulo: string}) {
        return this.tarefasService.criar(dados.titulo);
    }
}