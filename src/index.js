const path = require('path');
const fs = require('fs-extra');
const chalk = require('chalk');

async function createProject(options) {
  const { projectName, description = '' } = options;
  const targetDir = path.resolve(process.cwd(), projectName);

  // Check if directory already exists
  if (fs.existsSync(targetDir)) {
    console.error(chalk.red(`Error: Directory "${projectName}" already exists.`));
    process.exit(1);
  }

  console.log(chalk.blue(`Creating UniApp + Claude Code project: ${projectName}`));

  try {
    // Create project directory
    await fs.ensureDir(targetDir);

    // Create basic project structure
    await fs.ensureDir(path.join(targetDir, 'src'));
    await fs.ensureDir(path.join(targetDir, 'src/pages'));
    await fs.ensureDir(path.join(targetDir, 'src/components'));
    await fs.ensureDir(path.join(targetDir, 'src/static'));

    // Create a basic README for the project
    const readmeContent = `# ${projectName}

${description || `UniApp project created with create-uniapp-claude.`}

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

## AI-Assisted Development

This project is configured for Claude Code integration.
`;

    await fs.writeFile(path.join(targetDir, 'README.md'), readmeContent);

    console.log(chalk.green(`\n✅ Successfully created project "${projectName}"`));
    console.log(chalk.cyan('\nNext steps:'));
    console.log(chalk.white(`  cd ${projectName}`));
    console.log(chalk.white('  npm install'));
    console.log(chalk.white('  npm run dev'));
    console.log(chalk.cyan('\nHappy coding with Claude Code!'));

  } catch (error) {
    console.error(chalk.red('Failed to create project:'), error.message);
    process.exit(1);
  }
}

module.exports = { createProject };
