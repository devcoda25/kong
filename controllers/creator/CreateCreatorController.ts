import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateCreatorService } from '../../services/creator/CreateCreatorService';
import { Request } from 'express';

@Controller('creator')
export class CreateCreatorController {
    constructor(private readonly createCreatorService: CreateCreatorService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createCreatorService.execute(req.headers['authorization'], body);
    }
}
