import { MigrationInterface, QueryRunner } from "typeorm";

export class Initial1700112550045 implements MigrationInterface {
    name = 'Initial1700112550045'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "location" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" character varying NOT NULL, CONSTRAINT "PK_876d7bdba03c72251ec4c2dc827" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "phenomenon" ("id" SERIAL NOT NULL, "unit" character varying NOT NULL, "name" character varying NOT NULL, "description" character varying, CONSTRAINT "PK_1fd4c22bc46795e8b7112878ff0" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "sensor" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "reference" character varying NOT NULL, "deviceId" integer, "locationId" integer, CONSTRAINT "PK_ccc38b9aa8b3e198b6503d5eee9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "device" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "reference" character varying NOT NULL, CONSTRAINT "PK_2dc10972aa4e27c01378dad2c72" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "occupancy" ("time" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "status" boolean, "sensorId" integer, "phenomenonId" integer, CONSTRAINT "PK_8ff1c8ce988b2cd0ac77af542c9" PRIMARY KEY ("time", "status"))`);
        await queryRunner.query(`CREATE TABLE "measurement" ("time" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "value" numeric, "sensorId" integer, "phenomenonId" integer, CONSTRAINT "PK_d9e8e86e1b19ae32ca5bf2e2e1d" PRIMARY KEY ("time", "value"))`);
        await queryRunner.query(`CREATE TABLE "sensor_phenomena_phenomenon" ("sensorId" integer NOT NULL, "phenomenonId" integer NOT NULL, CONSTRAINT "PK_f960784b8f30e785855c5fd76ed" PRIMARY KEY ("sensorId", "phenomenonId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_6ed42d50843de0281c0625ff4e" ON "sensor_phenomena_phenomenon" ("sensorId") `);
        await queryRunner.query(`CREATE INDEX "IDX_125dfb44212bf1b3ed8bbaf5f3" ON "sensor_phenomena_phenomenon" ("phenomenonId") `);
        await queryRunner.query(`ALTER TABLE "sensor" ADD CONSTRAINT "FK_637f861f371f53ea993a31df5d0" FOREIGN KEY ("deviceId") REFERENCES "device"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sensor" ADD CONSTRAINT "FK_65ad3a5c448757c9aa15062df77" FOREIGN KEY ("locationId") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sensor_phenomena_phenomenon" ADD CONSTRAINT "FK_6ed42d50843de0281c0625ff4e2" FOREIGN KEY ("sensorId") REFERENCES "sensor"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "sensor_phenomena_phenomenon" ADD CONSTRAINT "FK_125dfb44212bf1b3ed8bbaf5f33" FOREIGN KEY ("phenomenonId") REFERENCES "phenomenon"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "sensor_phenomena_phenomenon" DROP CONSTRAINT "FK_125dfb44212bf1b3ed8bbaf5f33"`);
        await queryRunner.query(`ALTER TABLE "sensor_phenomena_phenomenon" DROP CONSTRAINT "FK_6ed42d50843de0281c0625ff4e2"`);
        await queryRunner.query(`ALTER TABLE "sensor" DROP CONSTRAINT "FK_65ad3a5c448757c9aa15062df77"`);
        await queryRunner.query(`ALTER TABLE "sensor" DROP CONSTRAINT "FK_637f861f371f53ea993a31df5d0"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_125dfb44212bf1b3ed8bbaf5f3"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_6ed42d50843de0281c0625ff4e"`);
        await queryRunner.query(`DROP TABLE "sensor_phenomena_phenomenon"`);
        await queryRunner.query(`DROP TABLE "measurement"`);
        await queryRunner.query(`DROP TABLE "occupancy"`);
        await queryRunner.query(`DROP TABLE "device"`);
        await queryRunner.query(`DROP TABLE "sensor"`);
        await queryRunner.query(`DROP TABLE "phenomenon"`);
        await queryRunner.query(`DROP TABLE "location"`);
    }

}
