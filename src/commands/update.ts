import { Command } from 'commander';
import { db } from '../db';

export function updateCommand(program: Command) {
  program
    .command('update')
    .description('更新已有的 ODPS 表信息')
    .requiredOption('-n, --name <name>', '要更新的表名')
    .option('-d, --desc <desc>', '新的业务含义/描述')
    .option('-f, --fields <fields>', '新的字段列表 (JSON 字符串格式)')
    .action((options) => {
      try {
        if (!options.desc && !options.fields) {
          console.error(`❌ 请提供要更新的描述 (--desc) 或字段 (--fields)`);
          return;
        }

        const query = db.query(`SELECT * FROM odps_tables WHERE table_name = $name`);
        const table = query.get({ $name: options.name }) as any;

        if (!table) {
          console.error(`❌ 找不到表: ${options.name}，请先使用 add 命令录入。`);
          return;
        }

        const newDesc = options.desc || table.description;
        let newFields = table.fields;

        if (options.fields) {
          // validate json
          JSON.parse(options.fields);
          newFields = options.fields;
        }

        const now = new Date().toISOString();

        const update = db.prepare(`
          UPDATE odps_tables
          SET description = $desc, fields = $fields, updated_at = $now
          WHERE table_name = $name
        `);

        update.run({
          $name: options.name,
          $desc: newDesc,
          $fields: newFields,
          $now: now
        });

        console.log(`✅ 成功更新表: ${options.name}`);
      } catch (error: any) {
        console.error(`❌ 更新失败: ${error.message}`);
      }
    });
}
