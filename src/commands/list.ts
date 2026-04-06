import { Command } from 'commander';
import { db } from '../db';

export function listCommand(program: Command) {
  program
    .command('list')
    .description('列出所有已录入的 ODPS 表')
    .action(() => {
      try {
        const query = db.query(`SELECT table_name, description, updated_at FROM odps_tables`);
        const tables = query.all() as any[];

        if (tables.length === 0) {
          console.log('ℹ️ 目前还没有录入任何表。');
          return;
        }

        console.log('\n📚 ODPS 表列表:');
        console.table(tables);
      } catch (error: any) {
        console.error(`❌ 查询失败: ${error.message}`);
      }
    });
}
