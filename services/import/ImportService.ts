import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';
import * as FormData from 'form-data';

@Injectable()
export class ImportService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async uploadCsv(authorization: string, file: Express.Multer.File) {
        const formData = new FormData();
        formData.append('file', file.buffer, file.originalname);

        return this.evmarkClient.post('/internal/import/csv', formData, {
            headers: {
                Authorization: authorization,
                ...formData.getHeaders(),
            }
        });
    }
}
