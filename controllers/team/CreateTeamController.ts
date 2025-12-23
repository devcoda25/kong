import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateTeamService } from '../../services/team/CreateTeamService';
import { Request } from 'express';

@Controller('team')
export class CreateTeamController {
    constructor(private readonly createTeamService: CreateTeamService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createTeamService.execute(req.headers['authorization'], body);
    }
}
