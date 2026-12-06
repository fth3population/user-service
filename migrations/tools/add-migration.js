const { execSync } = require('child_process');

const migrationName = process.argv[2];

if (!migrationName) throw new Error('Pass the name for migration');

const command = `sequelize-cli migration:generate --name ${migrationName}`;

execSync(command, { stdio: 'inherit' });