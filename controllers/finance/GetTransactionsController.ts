import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetTransactionsService } from '../../services/finance/GetTransactionsService';
import { Request } from 'express';

@Controller('finance/transactions')
export class GetTransactionsController {
    constructor(private readonly getTransactionsService: GetTransactionsService) { }

    @Get(':teamId')
    async handle(@Req() req: Request, @Param('teamId') teamId: string) {
        return this.getTransactionsService.execute(req.headers['authorization'], teamId);
    }
}
