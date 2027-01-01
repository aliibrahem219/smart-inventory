import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';
import { Response } from 'express';
import { QueryFailedError } from 'typeorm';

// PostgreSQL error codes
const DB_ERRORS: Record<string, { status: number; message: string }> = {
    '23505': { status: 409, message: 'Value already exists' },
    '23503': { status: 409, message: 'Related record conflict' },
    '23502': { status: 400, message: 'Missing required field' },
    '22P02': { status: 400, message: 'Invalid value' },
};

@Catch(QueryFailedError)
export class QueryFailedFilter implements ExceptionFilter {
    private readonly logger = new Logger(QueryFailedFilter.name);

    catch(exception: QueryFailedError, host: ArgumentsHost) {
        const response = host.switchToHttp().getResponse<Response>();
        const code = (exception.driverError as { code?: string }).code ?? '';
        const { status, message } = DB_ERRORS[code] ?? {
            status: 500,
            message: 'Internal server error',
        };

        this.logger.error(exception.message, exception.stack);
        response.status(status).json({ statusCode: status, message });
    }
}