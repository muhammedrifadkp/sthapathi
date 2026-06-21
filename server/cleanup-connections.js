const { killSleepConnections } = require('./utils/connectionChecker');

/**
 * Cleanup script to kill long-running sleep connections
 */
async function cleanup() {
  console.log('=== MySQL Connection Cleanup ===');
  console.log(new Date().toISOString());
  console.log('');
  
  // Kill sleep connections older than 60 seconds
  await killSleepConnections(60);
  
  console.log('\nCleanup completed.');
  process.exit(0);
}

cleanup().catch(error => {
  console.error('Cleanup failed:', error);
  process.exit(1);
});