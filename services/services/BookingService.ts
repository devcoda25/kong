
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class BookingService {
    constructor(private readonly client: EvmarkClient) { }

    async create(auth: string, body: any) {
        return this.client.post('/services/bookings', body, {
            headers: { Authorization: auth },
        });
    }

    async confirm(auth: string, id: string, providerId: string) {
        return this.client.patch(`/services/bookings/${id}`, { action: 'confirm', providerId }, {
            headers: { Authorization: auth },
        });
    }

    async reject(auth: string, id: string, providerId: string) {
        return this.client.patch(`/services/bookings/${id}`, { action: 'reject', providerId }, {
            headers: { Authorization: auth },
        });
    }

    async getBookings(auth: string, query: { providerId?: string; clientId?: string }) {
        let qs = '';
        if (query.providerId) qs = `?providerId=${query.providerId}`;
        else if (query.clientId) qs = `?clientId=${query.clientId}`;

        return this.client.get(`/services/bookings${qs}`, {
            headers: { Authorization: auth },
        });
    }
}
