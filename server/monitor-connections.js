const { showProcessList, killSleepConnections } = require('./utils/connectionChecker');

/**
 * Monitor MySQL connections and report on potential leaks
 */
async function monitorConnections() {
  console.log('=== MySQL Connection Monitor ===');
  console.log(new Date().toISOString());
  console.log('');
  
  await showProcessList();
  
  console.log('\n=== Recommendations ===');
  console.log('1. If sleep connections > 10%, consider optimizing connection handling');
  console.log('2. If long-running connections > 5, investigate the applications');
  console.log('3. Consider running "npm run cleanup" to kill old sleep connections');
}

monitorConnections();