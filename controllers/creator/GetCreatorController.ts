import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetCreatorService } from '../../services/creator/GetCreatorService';
import { Request } from 'express';

@Controller('creator')
export class GetCreatorController {
    constructor(private readonly getCreatorService: GetCreatorService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getCreatorService.execute(req.headers['authorization'], id);
    }
}
