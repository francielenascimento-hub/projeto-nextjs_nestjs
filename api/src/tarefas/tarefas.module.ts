import { Module } from '@nestjs/common';
import { TarefasService } from './tarefas.service.js';
import { TarefasController } from './tarefas.controller.js';

@Module({
  providers: [TarefasService],
  controllers: [TarefasController]
})
export class TarefasModule {}
