import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateDisputeService } from '../../services/dispute/CreateDisputeService';
import { Request } from 'express';

@Controller('dispute')
export class CreateDisputeController {
    constructor(private readonly createDisputeService: CreateDisputeService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createDisputeService.execute(req.headers['authorization'], body);
    }
}
