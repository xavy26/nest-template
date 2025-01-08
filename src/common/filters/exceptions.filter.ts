import { 
  ArgumentsHost, 
  BadRequestException, 
  Catch, 
  ExceptionFilter, 
  HttpException, 
  HttpStatus, 
  Logger 
} from "@nestjs/common";
import { ValidationError } from "class-validator";

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  
  private readonly logger = new Logger('ExceptionsFilter');

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;
    let message = exception.message;

    if (exception instanceof BadRequestException) {
      const response = exception.getResponse();

      if (Array.isArray(response) &&response[0] instanceof ValidationError) {
        const errors = (response as ValidationError[]).map(error => ({
          property: error.property,
          constraints: error.constraints,
        }));

        message = errors.map(error => {
          `${error.property}: ${Object.values(error.constraints).join(', ')}`
        });
      } else if (
        typeof response === 'object' &&
        'message' in response && 
        Array.isArray(response.message)
      ) {
        message = ((response as any).message as string[]).join(', ');
      } else {
        message = response.toString() || (response as any).message || [];
      }
    } else if (exception instanceof HttpException) {
      message = exception.message;
    } else {
      message = 'Internal server error';
    }

    const stack = exception.stack || null;

    this.logger.error(
      `Http Status: ${status} Error Message: ${message}`,
      stack as string || '',
    );

    response.status(status).json({
      status: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: message.toString(),
      stack,
    });
  }
}