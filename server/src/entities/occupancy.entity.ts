import { Column, Entity } from 'typeorm';

@Entity()
export class Occupancy {
  @Column({
    primary: true,
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  time: Date;

  @Column({ type: 'boolean', primary: true, default: null })
  status: boolean;

  @Column({ type: 'int', nullable: true })
  sensorId: number;

  @Column({ type: 'int', nullable: true })
  phenomenonId: number;
}
