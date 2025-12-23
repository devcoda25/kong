import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateComplianceDocService } from '../../services/compliance/CreateComplianceDocService';
import { Request } from 'express';

@Controller('compliance')
export class CreateComplianceDocController {
    constructor(private readonly createComplianceDocService: CreateComplianceDocService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createComplianceDocService.execute(req.headers['authorization'], body);
    }
}
