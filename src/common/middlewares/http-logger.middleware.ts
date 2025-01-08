import { Injectable, Logger, NestMiddleware } from "@nestjs/common";

@Injectable()
export class HttpLoggerMiddleware implements NestMiddleware {

  private readonly LOGGER_CONTEXT = 'ClientRequest';
  private readonly IPV4_REGEX = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;

  constructor(
    private readonly logger: Logger
  ) { }

  private getFormattedTime(initTime: number, endTime: number): string {
    const diff = endTime - initTime;
    return diff < 1000 ? `${diff}ms` : `${(diff / 1000).toFixed(2)}s`;
  }

  private getFOrmatedSize(size: number): string {
    const kbSize = size / 1024;
    return kbSize < 1024
      ? `${kbSize.toFixed(2)}KB`
      : `${(kbSize / 1024).toFixed(2)}MB`;
  }

  private getIpv4(ip?: string): string {
    if (!ip) return '';

    const match = ip.match(this.IPV4_REGEX);
    return match ? match[0] : ip;
  }

  use(req: any, res: any, next: (error?: Error | any) => void) {
    const { ip, method, originalUrl } = req;
    req['startTime'] = Date.now();

    res.on('finish', () => {
      const ipv4 = this.getIpv4(ip);
      const { statusCode } = res;
      const contentLength = this.getFOrmatedSize(
        Number(res.getHeader('content-length')) || 0
      )
      const responseTime = this.getFormattedTime(req['startTime'], Date.now());

      const logMessage = `${ipv4} | ${method} ${originalUrl} ${statusCode} ${responseTime} - ${contentLength}`;

      if (statusCode >= 500) {
        this.logger.error(logMessage, '', this.LOGGER_CONTEXT);
      } else if (statusCode >= 400) {
        this.logger.warn(logMessage, this.LOGGER_CONTEXT);
      } else {
        this.logger.log(logMessage, this.LOGGER_CONTEXT);
      }
    });

    next();
  }

}