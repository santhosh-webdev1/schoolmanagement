import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { StudentCreateDto } from './dto/create-student.dto';

import { Request } from '@nestjs/common';

