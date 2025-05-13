import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OperatorsService } from '../operators/operators.service';
import { Operator } from '../operators/operators.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly operatorService: OperatorsService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<Operator> {
    const operator =
      await this.operatorService.findByUsernameWithRole(username);

    if (!operator || !(await bcrypt.compare(password, operator.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return operator;
  }
  login(operator: Operator) {
    const payload = {
      username: operator.username,
      sub: operator.operator_id,
      role: operator.role?.role_name || null,
    };

    return {
      access_token: this.jwtService.sign(payload),
      username: operator.username,
      role_name: operator.role?.role_name || null,
    };
  }
}
