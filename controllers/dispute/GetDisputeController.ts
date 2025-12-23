import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetDisputeService } from '../../services/dispute/GetDisputeService';
import { Request } from 'express';

@Controller('dispute')
export class GetDisputeController {
    constructor(private readonly getDisputeService: GetDisputeService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getDisputeService.execute(req.headers['authorization'], id);
    }
}
