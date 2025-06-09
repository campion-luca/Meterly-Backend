import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request as ExpressRequest } from 'express';
@Controller('protected')
export class ProtectedController {
  @UseGuards(AuthGuard('jwt'))
  @Get()
  getProtected(@Request() req: ExpressRequest) {
    return {
      message: 'Accesso autorizzato',
      user: req.user,
    };
  }
}
