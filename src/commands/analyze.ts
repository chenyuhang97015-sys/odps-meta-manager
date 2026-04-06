import { Command } from 'commander';
import { db } from '../db';
import Anthropic from '@anthropic-ai/sdk';
import * as readline from 'readline';

export function analyzeCommand(program: Command) {
  program
    .command('analyze')
    .description('根据用户诉求进行数据分析规划')
    .requiredOption('-q, --query <query>', '数据分析诉求')
    .action(async (options) => {
      try {
        console.log(`\n🔍 正在分析诉求: "${options.query}"`);
        
        // 1. 尝试匹配现有模板
        const templatesQuery = db.query(`SELECT * FROM analysis_templates`);
        const templates = templatesQuery.all() as any[];
        
        let matchedTemplate = null;
        // 这里为了简化演示，采用关键字简单匹配。实际可用 LLM 判断哪个模板最合适
        for (const t of templates) {
           if (options.query.includes(t.name) || options.query.includes(t.description)) {
               matchedTemplate = t;
               break;
           }
        }

        if (matchedTemplate) {
            console.log(`\n✅ 匹配到现有模板: [${matchedTemplate.name}] - ${matchedTemplate.description}`);
            console.log(`\n🚀 正在严格按照模板逻辑执行分析...\n`);
            console.log(`--- 模板执行结果 ---`);
            // 这里替换为实际根据模板执行的逻辑（比如发Prompt给LLM或执行SQL）
            console.log(`(根据模板 ${matchedTemplate.name} 执行产出的报告)`);
            console.log(`--------------------\n`);
            console.log('🎉 分析完成 (使用模板)。');
            return;
        }

        // 2. 如果没有匹配模板，进行探索性分析 (模拟)
        console.log(`\n⚠️ 未匹配到现有模板，启动探索性分析...`);
        
        // 获取所有表信息作为上下文
        const tablesQuery = db.query(`SELECT table_name, description, fields FROM odps_tables`);
        const tables = tablesQuery.all() as any[];
        
        console.log(`\n🧠 正在根据本地录入的 ${tables.length} 张 ODPS 表，规划分析步骤...`);
        
        // 此处可调用 LLM 生成分析步骤 (模拟输出)
        const mockAnalysisPlan = `
1. 读取表 ods_user_behavior_log_d，提取 user_id 和 action_type 字段。
2. 过滤 action_type = 'purchase' 的数据。
3. 按 ds (日期) 进行聚合统计，计算每日购买用户数。
4. 结合诉求 "${options.query}" 生成最终结论。
`;
        console.log(`\n--- 探索分析结果 ---${mockAnalysisPlan}--------------------\n`);

        // 3. 询问用户是否沉淀模板
        const rl = readline.createInterface({
          input: process.stdin,
          output: process.stdout
        });

        rl.question('❓ 是否将本次分析过程沉淀为固定模板？(y/N) ', (answer) => {
          if (answer.toLowerCase() === 'y') {
            rl.question('请输入新模板名称: ', (name) => {
              rl.question('请输入新模板用途描述: ', (desc) => {
                 const now = new Date().toISOString();
                 const insert = db.prepare(`
                    INSERT INTO analysis_templates (name, description, analysis_logic, created_at)
                    VALUES ($name, $desc, $logic, $now)
                 `);
                 try {
                     insert.run({
                        $name: name,
                        $desc: desc,
                        $logic: mockAnalysisPlan.trim(),
                        $now: now
                     });
                     console.log(`✅ 成功沉淀模板: ${name}`);
                 } catch (e: any) {
                     console.error(`❌ 保存模板失败: ${e.message}`);
                 }
                 rl.close();
              });
            });
          } else {
            console.log('已跳过沉淀模板。');
            rl.close();
          }
        });

      } catch (error: any) {
        console.error(`❌ 分析失败: ${error.message}`);
      }
    });
}
