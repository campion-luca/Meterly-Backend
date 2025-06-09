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
import { UtenzeService } from './utenze.service';
import { Utility } from './utenze.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../users/user.entity';
import { UserService } from '../users/user.service';

@Controller('utenze')
export class UtenzeController {
  constructor(
    private readonly utenzeService: UtenzeService,
    private readonly userService: UserService,
  ) {}
  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll(
    @Req() req: Request & { user: User },
    @Query('work_name') workId: string,
  ): Promise<Utility[]> {
    const userId = req.user.user_id;

    const user = await this.userService.findOne(userId, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }
    return this.utenzeService.findAll(
      workId,
      Number(user.selectedProcurement.procurement_id),
    );
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.utenzeService.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.utenzeService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.utenzeService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.utenzeService.remove(id);
  }
}
