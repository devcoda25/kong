import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetContractService } from '../../services/contract/GetContractService';
import { Request } from 'express';

@Controller('contract')
export class GetContractController {
    constructor(private readonly getContractService: GetContractService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getContractService.execute(req.headers['authorization'], id);
    }
}
