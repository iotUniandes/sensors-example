import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Device } from './device.entity';
import { Location } from './location.entity';
import { Phenomenon } from './phenomenon.entity';

@Entity()
export class Sensor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  reference: string;

  @ManyToOne(() => Device, (device) => device.sensors)
  device: Device;

  @OneToOne(() => Location)
  @JoinColumn()
  location: Location;

  @ManyToMany(() => Phenomenon, (phenomenon) => phenomenon.sensors)
  @JoinTable()
  phenomena: Phenomenon[];
}
