import { Command } from 'commander';
import { addCommand } from './commands/add';
import { listCommand } from './commands/list';
import { getCommand } from './commands/get';
import { searchCommand } from './commands/search';
import { updateCommand } from './commands/update';
import { analyzeCommand } from './commands/analyze';
import { addTemplateCommand } from './commands/templates/add';
import { listTemplatesCommand } from './commands/templates/list';
import { getTemplateCommand } from './commands/templates/get';

const program = new Command();

program
  .name('odps-meta')
  .description('阿里云 ODPS 表元数据与数据分析 Agent 管理工具')
  .version('1.0.0');

// 表管理命令
addCommand(program);
listCommand(program);
getCommand(program);
searchCommand(program);
updateCommand(program);

// 模板管理命令
addTemplateCommand(program);
listTemplatesCommand(program);
getTemplateCommand(program);

// 分析命令
analyzeCommand(program);

program.parse();
