import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetWalletService } from '../../services/finance/GetWalletService';
import { Request } from 'express';

@Controller('finance/wallet')
export class GetWalletController {
    constructor(private readonly getWalletService: GetWalletService) { }

    @Get(':teamId')
    async handle(@Req() req: Request, @Param('teamId') teamId: string) {
        return this.getWalletService.execute(req.headers['authorization']);
    }
}
