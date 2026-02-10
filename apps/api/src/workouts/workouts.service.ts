import { Injectable } from '@nestjs/common';
import { CreateWorkoutDto } from './dto/create-workout.dto';
import { UpdateWorkoutDto } from './dto/update-workout.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { WorkoutPlan } from './entities/workout-plan.entity';
import { Repository } from 'typeorm';
import { AiService } from '../ai/ai.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class WorkoutsService {
  constructor(
    @InjectRepository(WorkoutPlan)
    private workoutPlanRepository: Repository<WorkoutPlan>,
    private aiService: AiService,
    private usersService: UsersService,
  ) { }

  async generatePlan(userId: string) {
    const user = await this.usersService.findOne(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Call AI Service
    const aiPlan = await this.aiService.generateWorkoutPlan(user);

    // Save Plan
    const plan = this.workoutPlanRepository.create({
      user_id: userId,
      schedule: aiPlan,
      is_active: true,
    });

    return this.workoutPlanRepository.save(plan);
  }

  create(createWorkoutDto: CreateWorkoutDto) {
    return 'This action adds a new workout';
  }

  findAll() {
    return `This action returns all workouts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} workout`;
  }

  update(id: number, updateWorkoutDto: UpdateWorkoutDto) {
    return `This action updates a #${id} workout`;
  }

  remove(id: number) {
    return `This action removes a #${id} workout`;
  }
}
