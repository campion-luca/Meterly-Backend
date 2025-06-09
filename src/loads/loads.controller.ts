import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { LoadService } from './loads.service';
import { Load } from './loads.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../users/user.entity';
import { UserService } from '../users/user.service';

@Controller('loads')
export class LoadController {
  constructor(
    private readonly loadService: LoadService,
    private readonly userService: UserService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async findByWorkAndProcurement(
    @Req() req: Request & { user: User },
    @Query('work_name') workId: string,
  ): Promise<Load[]> {
    const userId = req.user.user_id;

    const user = await this.userService.findOne(userId, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }
    return this.loadService.findByWorkAndProcurement(
      workId,
      Number(user.selectedProcurement.procurement_id),
    );
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Load> {
    return this.loadService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Load>): Promise<Load> {
    return this.loadService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Load>): Promise<Load> {
    return this.loadService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.loadService.delete(id);
  }
}
