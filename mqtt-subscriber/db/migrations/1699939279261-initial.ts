import { MigrationInterface, QueryRunner } from "typeorm";

export class Initial1699939279261 implements MigrationInterface {
    name = 'Initial1699939279261'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "occupancy" ("timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "status" boolean, "sensorId" integer NOT NULL, CONSTRAINT "PK_c9e8eccb479c81d4c9c757fcc26" PRIMARY KEY ("timestamp", "status"))`);
        await queryRunner.query(`CREATE TABLE "location" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" character varying NOT NULL, CONSTRAINT "PK_876d7bdba03c72251ec4c2dc827" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "sensor" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "reference" character varying NOT NULL, "deviceId" integer, "locationId" integer, CONSTRAINT "REL_65ad3a5c448757c9aa15062df7" UNIQUE ("locationId"), CONSTRAINT "PK_ccc38b9aa8b3e198b6503d5eee9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "device" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "reference" character varying NOT NULL, CONSTRAINT "PK_2dc10972aa4e27c01378dad2c72" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "measurement" ("timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "value" integer, "sensorId" integer, CONSTRAINT "PK_678b47de017b54c1d8ebb8cce48" PRIMARY KEY ("timestamp", "value", "sensorId"))`);
        await queryRunner.query(`ALTER TABLE "occupancy" ADD CONSTRAINT "FK_c21a9be010e721881e946105c0d" FOREIGN KEY ("sensorId") REFERENCES "sensor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sensor" ADD CONSTRAINT "FK_637f861f371f53ea993a31df5d0" FOREIGN KEY ("deviceId") REFERENCES "device"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sensor" ADD CONSTRAINT "FK_65ad3a5c448757c9aa15062df77" FOREIGN KEY ("locationId") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "sensor" DROP CONSTRAINT "FK_65ad3a5c448757c9aa15062df77"`);
        await queryRunner.query(`ALTER TABLE "sensor" DROP CONSTRAINT "FK_637f861f371f53ea993a31df5d0"`);
        await queryRunner.query(`ALTER TABLE "occupancy" DROP CONSTRAINT "FK_c21a9be010e721881e946105c0d"`);
        await queryRunner.query(`DROP TABLE "measurement"`);
        await queryRunner.query(`DROP TABLE "device"`);
        await queryRunner.query(`DROP TABLE "sensor"`);
        await queryRunner.query(`DROP TABLE "location"`);
        await queryRunner.query(`DROP TABLE "occupancy"`);
    }

}
