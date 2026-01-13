import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { memoryStorage } from 'multer';

@Controller('movies')
@UseGuards(JwtAuthGuard)
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('poster', {
      storage: memoryStorage(),
      limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    }),
  )
  async create(
    @Body() createMovieDto: CreateMovieDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    let posterUrl: string | undefined;
    if (file) {
      const base64 = file.buffer.toString('base64');
      posterUrl = `data:${file.mimetype};base64,${base64}`;
    }
    return this.moviesService.create(createMovieDto, posterUrl);
  }

  @Get()
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('pageSize', new DefaultValuePipe(8), ParseIntPipe) pageSize: number,
  ) {
    return this.moviesService.findAll(page, pageSize);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.moviesService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileInterceptor('poster', {
      storage: memoryStorage(),
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  async update(
    @Param('id') id: string,
    @Body() updateMovieDto: UpdateMovieDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    let posterUrl: string | undefined;
    if (file) {
      const base64 = file.buffer.toString('base64');
      posterUrl = `data:${file.mimetype};base64,${base64}`;
    }
    return this.moviesService.update(id, updateMovieDto, posterUrl);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.moviesService.remove(id);
    return { message: 'Movie deleted successfully' };
  }
}

