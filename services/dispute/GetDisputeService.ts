import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetDisputeService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, id: string) {
        return this.evmarkClient.get(`/internal/dispute/${id}`, {
            headers: { Authorization: authorization }
        });
    }
}
