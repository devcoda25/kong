import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class LoginService {
    constructor(
        private readonly evmarkClient: EvmarkClient
    ) { }

    async execute(body: any) {
        // [BYPASS] MyAccounts Connection - Proxy to Local Evmark
        try {
            // Evmark Login -> Returns { access_token, user }
            const authResponse = await this.evmarkClient.post('/internal/auth/login', body);
            return authResponse;
        } catch (error) {
            console.error('Evmark Local Login Failed', error);
            throw error;
        }
    }
}
