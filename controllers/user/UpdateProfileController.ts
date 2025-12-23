import { Controller, Put, Body, Req } from '@nestjs/common';
import { UpdateProfileService } from '../../services/user/UpdateProfileService';
import { Request } from 'express';

@Controller('user')
export class UpdateProfileController {
    constructor(private readonly updateProfileService: UpdateProfileService) { }

    @Put('profile')
    async handle(@Req() req: Request, @Body() body: any) {
        return this.updateProfileService.execute(req.headers['authorization'], body);
    }
}
