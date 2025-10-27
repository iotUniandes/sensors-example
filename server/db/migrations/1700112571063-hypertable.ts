import { MigrationInterface, QueryRunner } from 'typeorm';

export class Hypertable1700112571063 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`SELECT create_hypertable('measurement', 'time');`);
    await queryRunner.query(`SELECT create_hypertable('occupancy', 'time');`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
