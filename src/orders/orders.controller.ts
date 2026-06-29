import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users/:userId/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Param('userId') userId: string) {
    return this.ordersService.findAllByUser(userId);
  }

  @Get(':orderId')
  findOne(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
  ) {
    return this.ordersService.findOne(userId, orderId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Param('userId') userId: string,
    @Body() dto: CreateOrderDto,
  ) {
    return this.ordersService.create(userId, dto);
  }

  @Patch(':orderId')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
    @Body() dto: UpdateOrderDto,
  ) {
    return this.ordersService.update(userId, orderId, dto);
  }

  @Delete(':orderId')
  @HttpCode(204)
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
  ) {
    return this.ordersService.remove(userId, orderId);
  }
}
