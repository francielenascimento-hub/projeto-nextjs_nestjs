import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Delete } from '@nestjs/common';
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

    @Patch(':id')
    alternar(@Param('id', ParseIntPipe) id: number) {
        return this.tarefasService.alternar(id);
    }

    @Delete(':id')
    remover(@Param('id', ParseIntPipe) id: number) {
        this.tarefasService.remover(id);
    }
}