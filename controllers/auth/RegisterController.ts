import { Controller, Post, Body } from '@nestjs/common';
import { RegisterService } from '../../services/auth/RegisterService';

@Controller('auth')
export class RegisterController {
    constructor(private readonly registerService: RegisterService) { }

    @Post('register')
    async handle(@Body() body: any) {
        return this.registerService.execute(body);
    }
}
