import { Command } from 'commander';
import { db } from '../db';

export function addCommand(program: Command) {
  program
    .command('add')
    .description('录入一张新的 ODPS 表')
    .requiredOption('-n, --name <name>', '表名')
    .requiredOption('-d, --desc <desc>', '表的业务含义/描述')
    .requiredOption('-f, --fields <fields>', '字段列表 (JSON 字符串格式，如: [{"name":"id","type":"string"}])')
    .action((options) => {
      try {
        const fields = JSON.parse(options.fields);
        const now = new Date().toISOString();

        const insert = db.prepare(`
          INSERT INTO odps_tables (table_name, description, fields, created_at, updated_at)
          VALUES ($name, $desc, $fields, $now, $now)
        `);

        insert.run({
          $name: options.name,
          $desc: options.desc,
          $fields: JSON.stringify(fields),
          $now: now
        });

        console.log(`✅ 成功录入表: ${options.name}`);
      } catch (error: any) {
        if (error.message.includes('UNIQUE constraint failed')) {
          console.error(`❌ 错误: 表 ${options.name} 已经存在！如需更新请使用 update 命令。`);
        } else {
          console.error(`❌ 发生错误: ${error.message}`);
        }
      }
    });
}
