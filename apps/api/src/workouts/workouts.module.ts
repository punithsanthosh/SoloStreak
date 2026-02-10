import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkoutPlan } from './entities/workout-plan.entity';
import { Exercise } from './entities/exercise.entity';
import { AiModule } from '../ai/ai.module';
import { UsersModule } from '../users/users.module';
import { WorkoutsController } from './workouts.controller';
import { WorkoutsService } from './workouts.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([WorkoutPlan, Exercise]),
    AiModule,
    UsersModule, // Needed to fetch user profile
  ],
  controllers: [WorkoutsController],
  providers: [WorkoutsService],
})
export class WorkoutsModule { }
