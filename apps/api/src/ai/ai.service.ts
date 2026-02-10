import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AiService {
    constructor(private configService: ConfigService) { }

    async generateWorkoutPlan(userProfile: any): Promise<any> {
        // TODO: Integrate Gemini API here
        // const apiKey = this.configService.get<string>('GEMINI_API_KEY');

        // Mock response for now
        return {
            goal: userProfile.goal,
            days_per_week: 3,
            schedule: [
                {
                    day: 'Monday',
                    focus: 'Push',
                    exercises: [
                        { name: 'Push Usage', sets: 3, reps: 10 },
                        { name: 'Bench Press', sets: 3, reps: 8 },
                    ]
                },
                {
                    day: 'Wednesday',
                    focus: 'Pull',
                    exercises: [
                        { name: 'Pull Ups', sets: 3, reps: 10 },
                        { name: 'Barbell Row', sets: 3, reps: 8 },
                    ]
                },
                {
                    day: 'Friday',
                    focus: 'Legs',
                    exercises: [
                        { name: 'Squats', sets: 3, reps: 10 },
                        { name: 'Lunges', sets: 3, reps: 12 },
                    ]
                }
            ]
        };
    }
}
