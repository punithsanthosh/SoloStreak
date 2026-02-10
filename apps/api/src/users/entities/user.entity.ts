import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum UserGoal {
    LOSE_WEIGHT = 'LOSE_WEIGHT',
    GAIN_MUSCLE = 'GAIN_MUSCLE',
    MAINTAIN = 'MAINTAIN',
}

export enum ExperienceLevel {
    BEGINNER = 'BEGINNER',
    INTERMEDIATE = 'INTERMEDIATE',
    ADVANCED = 'ADVANCED',
}

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column({ select: false })
    password: string;

    @Column({ nullable: true })
    full_name: string;

    @Column({ nullable: true, type: 'float' })
    weight: number; // in kg

    @Column({ nullable: true, type: 'float' })
    height: number; // in cm

    @Column({ nullable: true })
    age: number;

    @Column({
        type: 'enum',
        enum: UserGoal,
        nullable: true,
    })
    goal: UserGoal;

    @Column({
        type: 'enum',
        enum: ExperienceLevel,
        nullable: true,
    })
    experience_level: ExperienceLevel;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
