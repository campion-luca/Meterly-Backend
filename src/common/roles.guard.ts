import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { IS_PUBLIC_KEY } from './public.decorator'; // 👈 Importa il decoratore @Public
import { AuthenticatedRequest } from './authenticated-request.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 👇 1. Salta la verifica se la route è pubblica
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    // 👇 2. Estrai i ruoli richiesti dalla route
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    const userRole = user?.role?.toUpperCase().trim(); // normalizza se serve

    // 👇 3. Verifica il ruolo
    if (!userRole || !requiredRoles?.includes(userRole)) {
      throw new ForbiddenException('Ruolo non autorizzato');
    }

    return true;
  }
}
