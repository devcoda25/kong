import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetLiveSessionService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, id: string) {
        return this.evmarkClient.get(`/internal/livesession/${id}`, {
            headers: { Authorization: authorization }
        });
    }
}
