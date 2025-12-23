import { Controller, Get, Req } from '@nestjs/common';
import { GetProfileService } from '../../services/user/GetProfileService';
import { Request } from 'express';

@Controller('user')
export class GetProfileController {
    constructor(private readonly getProfileService: GetProfileService) { }

    @Get('profile')
    async handle(@Req() req: Request) {
        return this.getProfileService.execute(req.headers['authorization']);
    }
}
