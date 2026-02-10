import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class WorkoutPlan {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column()
    user_id: string;

    @Column({ default: true })
    is_active: boolean;

    @Column({ type: 'jsonb', nullable: true })
    schedule: any; // The AI generated weekly plan

    @CreateDateColumn()
    created_at: Date;
}
