import { Command } from 'commander';
import { db } from '../db';

export function getCommand(program: Command) {
  program
    .command('get')
    .description('获取指定表的详细信息和字段')
    .requiredOption('-n, --name <name>', '表名')
    .action((options) => {
      try {
        const query = db.query(`SELECT * FROM odps_tables WHERE table_name = $name`);
        const table = query.get({ $name: options.name }) as any;

        if (!table) {
          console.error(`❌ 找不到表: ${options.name}`);
          return;
        }

        console.log(`\n📋 表名: ${table.table_name}`);
        console.log(`📝 描述: ${table.description}`);
        console.log(`🕒 更新时间: ${table.updated_at}`);
        console.log(`\n🏷️ 字段列表:`);
        const fields = JSON.parse(table.fields);
        console.table(fields);

      } catch (error: any) {
        console.error(`❌ 获取失败: ${error.message}`);
      }
    });
}
