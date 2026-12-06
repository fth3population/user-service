import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
} from '@nestjs/common';
import { appConfig } from '../../configuration/configs';
import { ConfigType } from '@nestjs/config';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly apiKey: string;
  constructor(
    @Inject(appConfig.KEY)
    private appConfigCredentials: ConfigType<typeof appConfig>,
  ) {
    const { apiKey } = appConfigCredentials;

    this.apiKey = apiKey;
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['x-api-key'];
    return authHeader === this.apiKey;
  }
}
