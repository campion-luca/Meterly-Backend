import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../users/user.service';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly operatorService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<User> {
    const operator =
      await this.operatorService.findByUsernameWithRole(username);

    if (!operator || !(await bcrypt.compare(password, operator.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return operator;
  }
  login(operator: User) {
    const payload = {
      username: operator.username,
      sub: operator.user_id,
      role: operator.role?.role_name || null,
    };

    return {
      access_token: this.jwtService.sign(payload),
      username: operator.username,
      role_name: operator.role?.role_name || null,
    };
  }
}
