import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../users/user.service';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcrypt';
import { UserAccessLogService } from '../user-access-log/users-access-log.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly operatorService: UserService,
    private readonly jwtService: JwtService,
    private readonly accessLogService: UserAccessLogService,
  ) {}

  async validateUser(username: string, password: string): Promise<User> {
    const operator =
      await this.operatorService.findByUsernameWithRole(username);

    if (!operator || !(await bcrypt.compare(password, operator.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return operator;
  }

  async login(operator: User) {
    // Salva log di accesso
    await this.accessLogService.create({
      userId: operator.user_id,
      accessDate: new Date(),
    });

    const payload = {
      sub: operator.user_id,
      username: operator.username,
      role: operator.role?.role_name,
    };

    return {
      access_token: this.jwtService.sign(payload),
      username: operator.username,
      user_id: operator.user_id,
      role_name: operator.role?.role_name || null,
    };
  }
}
