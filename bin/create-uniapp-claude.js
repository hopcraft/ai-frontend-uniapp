#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const prompts = require('prompts');
const path = require('path');
const { createProject } = require('../src/index');

const packageJson = require('../package.json');

program
  .name('create-uniapp-claude')
  .description('UniApp + Claude Code 智能开发脚手架')
  .version(packageJson.version, '-v, --version')
  .argument('[project-name]', 'name of the project to create')
  .option('-d, --default', 'use default configuration without prompts')
  .action(async (projectName, options) => {
    // If project name is not provided and not using defaults, ask interactively
    if (!projectName && !options.default) {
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
      const targetDir = path.resolve(process.cwd(), projectName);

      await createProject({
        projectName: response.projectName,
        targetDir,
        description: response.description
      });
    } else if (options.default) {
      // Use default configuration
      const defaultName = projectName || 'uniapp-project';
      const targetDir = path.resolve(process.cwd(), defaultName);
      console.log(chalk.blue(`Creating project with default configuration: ${defaultName}`));
      await createProject({
        projectName: defaultName,
        targetDir,
        useDefaults: true
      });
    } else {
      const targetDir = path.resolve(process.cwd(), projectName);
      await createProject({ projectName, targetDir });
    }
  });

program.parse();
