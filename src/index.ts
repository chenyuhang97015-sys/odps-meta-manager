import { Command } from 'commander';
import { addCommand } from './commands/add';
import { listCommand } from './commands/list';
import { getCommand } from './commands/get';
import { searchCommand } from './commands/search';
import { updateCommand } from './commands/update';

const program = new Command();

program
  .name('odps-meta')
  .description('阿里云 ODPS 表元数据本地管理工具 (Agent 使用)')
  .version('1.0.0');

addCommand(program);
listCommand(program);
getCommand(program);
searchCommand(program);
updateCommand(program);

program.parse();