
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class SellerProfileService {
    constructor(private readonly client: EvmarkClient) { }

    async submitOnboarding(token: string, data: any) {
        return this.client.post('/seller-profile/submit', data, {
            headers: { Authorization: token }
        });
    }

    async getStatus(token: string, teamId: string) {
        return this.client.get(`/seller-profile/status?teamId=${teamId}`, {
            headers: { Authorization: token }
        });
    }

    async getFeedback(token: string, teamId: string) {
        return this.client.get(`/seller-profile/sendback?teamId=${teamId}`, {
            headers: { Authorization: token }
        });
    }
}
