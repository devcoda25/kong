import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetTeamService } from '../../services/team/GetTeamService';
import { Request } from 'express';

@Controller('team')
export class GetTeamController {
    constructor(private readonly getTeamService: GetTeamService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getTeamService.execute(req.headers['authorization'], id);
    }
}
