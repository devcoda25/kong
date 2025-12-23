import { Controller, Post, UseInterceptors, UploadedFile, Req, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImportService } from '../../services/import/ImportService';
import { Request } from 'express';

@Controller('import')
export class ImportController {
    constructor(private readonly importService: ImportService) { }

    @Post('csv')
    @UseInterceptors(FileInterceptor('file'))
    async uploadCsv(@Req() req: Request, @UploadedFile() file: Express.Multer.File) {
        if (!file) throw new BadRequestException('No file uploaded');
        return this.importService.uploadCsv(req.headers['authorization'], file);
    }
}
