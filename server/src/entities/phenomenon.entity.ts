import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Sensor } from './sensor.entity';

@Entity()
export class Phenomenon {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  unit: string;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ManyToMany(() => Sensor, (sensor) => sensor.phenomena)
  sensors: Sensor[];
}
