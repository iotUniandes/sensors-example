import { MigrationInterface, QueryRunner } from 'typeorm';

export class HypertableMeasurements1699939323290 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `SELECT create_hypertable('measurement', 'timestamp');`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
