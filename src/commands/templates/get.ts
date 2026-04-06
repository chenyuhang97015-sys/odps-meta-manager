import { Command } from 'commander';
import { db } from '../../db';

export function getTemplateCommand(program: Command) {
  program
    .command('get-template')
    .description('获取指定分析模板的详情')
    .requiredOption('-n, --name <name>', '模板名称')
    .action((options) => {
      try {
        const query = db.query(`SELECT * FROM analysis_templates WHERE name = $name`);
        const template = query.get({ $name: options.name }) as any;

        if (!template) {
          console.error(`❌ 找不到模板: ${options.name}`);
          return;
        }

        console.log(`\n📋 模板名称: ${template.name}`);
        console.log(`📝 描述: ${template.description}`);
        console.log(`🕒 创建时间: ${template.created_at}`);
        console.log(`\n⚙️ 分析逻辑 (Prompt):\n${template.analysis_logic}`);

      } catch (error: any) {
        console.error(`❌ 获取失败: ${error.message}`);
      }
    });
}
