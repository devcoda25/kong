
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class ShippingProfileService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async create(authorization: string, body: any) {
        return this.evmarkClient.post('/logistics/shipping-profiles', body, {
            headers: { Authorization: authorization }
        });
    }

    async getByTeam(authorization: string, teamId: string) {
        return this.evmarkClient.get(`/logistics/shipping-profiles?teamId=${teamId}`, {
            headers: { Authorization: authorization }
        });
    }

    async update(authorization: string, id: string, body: any) {
        return this.evmarkClient.patch(`/logistics/shipping-profiles/${id}`, body, {
            headers: { Authorization: authorization }
        });
    }

    async delete(authorization: string, id: string) {
        return this.evmarkClient.delete(`/logistics/shipping-profiles/${id}`, {
            headers: { Authorization: authorization }
        });
    }
}
