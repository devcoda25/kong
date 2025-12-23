import { Controller, Post, Body } from '@nestjs/common';
import { LoginService } from '../../services/auth/LoginService';

@Controller('auth')
export class LoginController {
    constructor(private readonly loginService: LoginService) { }

    @Post('login')
    async handle(@Body() body: any) {
        return this.loginService.execute(body);
    }
}
