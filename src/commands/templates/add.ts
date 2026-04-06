import { Command } from 'commander';
import { db } from '../../db';

export function addTemplateCommand(program: Command) {
  program
    .command('add-template')
    .description('保存一个新的数据分析模板')
    .requiredOption('-n, --name <name>', '模板名称')
    .requiredOption('-d, --desc <desc>', '模板用途描述')
    .requiredOption('-l, --logic <logic>', '分析逻辑或Prompt')
    .action((options) => {
      try {
        const now = new Date().toISOString();

        const insert = db.prepare(`
          INSERT INTO analysis_templates (name, description, analysis_logic, created_at)
          VALUES ($name, $desc, $logic, $now)
        `);

        insert.run({
          $name: options.name,
          $desc: options.desc,
          $logic: options.logic,
          $now: now
        });

        console.log(`✅ 成功保存模板: ${options.name}`);
      } catch (error: any) {
        if (error.message.includes('UNIQUE constraint failed')) {
          console.error(`❌ 错误: 模板 ${options.name} 已经存在！`);
        } else {
          console.error(`❌ 发生错误: ${error.message}`);
        }
      }
    });
}
