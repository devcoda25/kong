import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class RegisterService {
    constructor(
        private readonly evmarkClient: EvmarkClient
    ) { }

    async execute(body: any) {
        // [BYPASS] MyAccounts Connection - Proxy to Local Evmark
        try {
            // Evmark Register -> Login -> Returns { access_token, user }
            const authResponse = await this.evmarkClient.post('/internal/auth/register', body);
            return authResponse;
        } catch (error) {
            console.error('Evmark Local Auth Failed', error);
            throw error; // Let controller handle 500
        }
    }
}
