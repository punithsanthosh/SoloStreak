import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Exercise {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    muscle_group: string; // Chest, Back, Legs, etc.

    @Column({ nullable: true })
    equipment: string; // Barbell, Dumbbell, Machine, Bodyweight

    @Column({ nullable: true })
    difficulty: string; // Beginner, Intermediate, Advanced

    @Column({ nullable: true })
    video_url: string;

    @Column({ type: 'text', nullable: true })
    instructions: string;
}
