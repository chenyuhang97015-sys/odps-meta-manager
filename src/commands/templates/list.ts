import { Command } from 'commander';
import { db } from '../../db';

export function listTemplatesCommand(program: Command) {
  program
    .command('list-templates')
    .description('列出所有保存的分析模板')
    .action(() => {
      try {
        const query = db.query(`SELECT id, name, description, created_at FROM analysis_templates`);
        const templates = query.all() as any[];

        if (templates.length === 0) {
          console.log('ℹ️ 目前还没有保存任何分析模板。');
          return;
        }

        console.log('\n📚 分析模板列表:');
        console.table(templates);
      } catch (error: any) {
        console.error(`❌ 查询失败: ${error.message}`);
      }
    });
}
