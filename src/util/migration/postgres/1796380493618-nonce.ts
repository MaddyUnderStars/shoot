import { MigrationInterface, QueryRunner } from "typeorm";

export class Nonce1796380493618 implements MigrationInterface {
	name = "Nonce1796380493618";

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			`ALTER TABLE messages ALTER COLUMN nonce TYPE varchar USING nonce::varchar`,
		);
		await queryRunner.query(
			`CREATE INDEX "IDX_e7997efdd2aca366b44813b4d2" ON "messages" ("nonce")`,
		);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`ALTER TABLE "messages" DROP COLUMN "nonce"`);
		await queryRunner.query(`ALTER TABLE "messages" ADD "nonce" uuid`);
	}
}
