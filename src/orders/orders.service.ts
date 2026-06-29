import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  private toObjectId(id: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid ObjectId: ${id}`);
    }
    return new Types.ObjectId(id);
  }

  async findAllByUser(userId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ userId: this.toObjectId(userId) }).exec();
  }

  async findOne(userId: string, orderId: string): Promise<OrderDocument> {
    const order = await this.orderModel
      .findOne({ _id: orderId, userId: this.toObjectId(userId) })
      .exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async create(
    userId: string,
    dto: CreateOrderDto,
  ): Promise<OrderDocument> {
    const order = new this.orderModel({
      ...dto,
      status: dto.status || 'pending',
      description: dto.description || '',
      userId: this.toObjectId(userId),
    });
    return order.save();
  }

  async update(
    userId: string,
    orderId: string,
    dto: UpdateOrderDto,
  ): Promise<OrderDocument> {
    const order = await this.orderModel
      .findOneAndUpdate(
        { _id: orderId, userId: this.toObjectId(userId) },
        { $set: dto },
        { new: true },
      )
      .exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async remove(userId: string, orderId: string): Promise<void> {
    const result = await this.orderModel
      .deleteOne({ _id: orderId, userId: this.toObjectId(userId) })
      .exec();
    if (result.deletedCount === 0) throw new NotFoundException('Order not found');
  }
}
