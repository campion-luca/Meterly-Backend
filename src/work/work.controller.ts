import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { WorkService } from './work.service';
import { Work } from './work.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserService } from '../users/user.service';
import { User } from '../users/user.entity';

@Controller('works')
export class WorkController {
  constructor(
    private readonly workService: WorkService,
    private readonly userService: UserService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll(@Req() req: Request & { user: User }): Promise<Work[]> {
    const userId = req.user.user_id;

    const user = await this.userService.findOne(userId, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }

    return this.workService.findAll(user.selectedProcurement.procurement_id);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Work> {
    return this.workService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Work>): Promise<Work> {
    return this.workService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Work>): Promise<Work> {
    return this.workService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.workService.delete(id);
  }
}
