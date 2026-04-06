import { Command } from 'commander';
import { db } from '../db';

export function searchCommand(program: Command) {
  program
    .command('search')
    .description('根据关键字模糊搜索表名或描述')
    .requiredOption('-k, --keyword <keyword>', '搜索关键字')
    .action((options) => {
      try {
        const query = db.query(`
          SELECT table_name, description
          FROM odps_tables
          WHERE table_name LIKE $kw OR description LIKE $kw
        `);

        const kw = `%${options.keyword}%`;
        const tables = query.all({ $kw: kw }) as any[];

        if (tables.length === 0) {
          console.log(`ℹ️ 没有找到包含 "${options.keyword}" 的表。`);
          return;
        }

        console.log(`\n🔍 搜索结果 ("${options.keyword}"):`);
        console.table(tables);
      } catch (error: any) {
        console.error(`❌ 搜索失败: ${error.message}`);
      }
    });
}
