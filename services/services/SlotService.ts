
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class SlotService {
    constructor(private readonly client: EvmarkClient) { }

    async getSlots(auth: string, serviceId: string, date: string) {
        return this.client.get(`/services/slots?serviceId=${serviceId}&date=${date}`, {
            headers: { Authorization: auth },
        });
    }
}
