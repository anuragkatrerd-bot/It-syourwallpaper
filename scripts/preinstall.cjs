const fs = require('fs');
const path = require('path');

// Clean lockfiles that are not pnpm-lock.yaml
['package-lock.json', 'yarn.lock'].forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
      console.log(`Removed unwanted lockfile: ${file}`);
    } catch (e) {
      console.warn(`Could not remove ${file}: ${e.message}`);
    }
  }
});

// Force pnpm usage
const userAgent = process.env.npm_config_user_agent || '';
if (!userAgent.startsWith('pnpm/')) {
  console.error('\x1b[31mError: This project uses pnpm workspaces. Please run "pnpm install" instead of "npm install" or "yarn install".\x1b[0m');
  process.exit(1);
}
