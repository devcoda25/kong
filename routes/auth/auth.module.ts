import { Module } from '@nestjs/common';
import { LoginController } from '../../controllers/auth/LoginController';
import { RegisterController } from '../../controllers/auth/RegisterController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { LoginService } from '../../services/auth/LoginService';
import { RegisterService } from '../../services/auth/RegisterService';

@Module({
    controllers: [LoginController, RegisterController],
    providers: [EvmarkClient, LoginService, RegisterService],
})
export class AuthModule { }
