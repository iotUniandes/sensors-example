import { Column, Entity } from 'typeorm';

@Entity()
export class Measurement {
  @Column({
    primary: true,
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  time: Date;

  @Column({ type: 'numeric', primary: true, default: null })
  value: number;

  @Column({ primary: true, type: 'int', nullable: true })
  sensorId: number;

  @Column({ type: 'int', nullable: true })
  phenomenonId: number;
}
