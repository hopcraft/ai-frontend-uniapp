#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const prompts = require('prompts');
const { createProject } = require('../src/index');

const packageJson = require('../package.json');

program
  .name('create-uniapp-claude')
  .description('UniApp + Claude Code 智能开发脚手架')
  .version(packageJson.version, '-v, --version')
  .argument('[project-name]', 'name of the project to create')
  .action(async (projectName) => {
    // If project name is not provided, use prompts to ask interactively
    if (!projectName) {
      const response = await prompts([
        {
          type: 'text',
          name: 'projectName',
          message: 'Project name:',
          validate: (value) => {
            if (!value || value.trim() === '') {
              return 'Please enter a project name';
            }
            return true;
          }
        },
        {
          type: 'text',
          name: 'description',
          message: 'Project description (optional):'
        }
      ], {
        onCancel: () => {
          console.log(chalk.yellow('\nOperation cancelled.'));
          process.exit(0);
        }
      });

      projectName = response.projectName;

      await createProject({
        projectName: response.projectName,
        description: response.description
      });
    } else {
      await createProject({ projectName });
    }
  });

program.parse();
