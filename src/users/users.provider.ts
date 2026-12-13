import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './models/user.model';
import { CreateUserReqDto } from './dto/create-user.dto';
import { IUser } from './interfaces/user.interface';
import { UpdateUserReqDto } from './dto/update-user.dto';
import { GetUsersByFilterReqDto } from './dto/get-users-by-filter.dto';
import { Op, WhereOptions } from 'sequelize';
import { containsPattern } from '../utils/orm.utils';
import { SortBy } from './enums/sort-by.enum';
import { SortDir } from './enums/sort-dir.enum';

@Injectable()
export class UsersProvider {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async createOne(createUserReqDto: CreateUserReqDto): Promise<IUser> {
    return this.userModel.create(createUserReqDto);
  }

  async findOneById(userId: string): Promise<IUser | null> {
    return this.userModel.findByPk(userId);
  }

  async findByFilter(
    getUsersByFilterReqDto: GetUsersByFilterReqDto,
  ): Promise<IUser[]> {
    const {
      page,
      limit,
      name,
      email,
      createdTo,
      createdFrom,
      sortBy = SortBy.createdAt,
      sortDir = SortDir.Desc,
    } = getUsersByFilterReqDto;

    const where: WhereOptions<IUser> = {};

    if (name) {
      where['name'] = { [Op.iLike]: containsPattern(name) };
    }

    if (email) {
      where['email'] = { [Op.iLike]: containsPattern(email) };
    }

    if (createdFrom || createdTo) {
      const range: { [Op.gte]?: Date; [Op.lte]?: Date } = {};

      if (createdFrom) {
        range[Op.gte] = createdFrom;
      }

      if (createdTo) {
        range[Op.lte] = createdTo;
      }

      where['createdAt'] = range;
    }

    return this.userModel.findAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [
        [sortBy, sortDir],
        ['id', SortDir.Asc],
      ],
    });
  }

  async updateOneById(
    userId: string,
    updateUserReqDto: UpdateUserReqDto,
  ): Promise<number> {
    const [count] = await this.userModel.update(updateUserReqDto, {
      where: { id: userId },
    });

    return count;
  }

  async deleteOneById(userId: string): Promise<number> {
    return this.userModel.destroy({ where: { id: userId } });
  }
}
