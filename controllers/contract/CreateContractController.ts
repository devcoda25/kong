import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateContractService } from '../../services/contract/CreateContractService';
import { Request } from 'express';

@Controller('contract')
export class CreateContractController {
    constructor(private readonly createContractService: CreateContractService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createContractService.execute(req.headers['authorization'], body);
    }
}
