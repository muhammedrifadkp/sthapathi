const db = require('../config/db');

/**
 * Utility to check for MySQL connection leaks
 */
async function showProcessList() {
  try {
    const [rows] = await db.execute('SHOW FULL PROCESSLIST');
    console.log('Current MySQL Connections:');
    console.log('========================');
    
    rows.forEach(row => {
      console.log(`ID: ${row.Id}, User: ${row.User}, Host: ${row.Host}, db: ${row.db}, Command: ${row.Command}, Time: ${row.Time}, State: ${row.State}, Info: ${row.Info || 'N/A'}`);
    });
    
    // Count sleep connections
    const sleepConnections = rows.filter(row => row.Command === 'Sleep');
    console.log(`\nSleep Connections: ${sleepConnections.length}/${rows.length} (${Math.round((sleepConnections.length/rows.length)*100)}%)`);
    
    // Show long-running connections (more than 60 seconds)
    const longRunning = rows.filter(row => row.Time > 60);
    console.log(`\nLong-running connections (>60s): ${longRunning.length}`);
    longRunning.forEach(row => {
      console.log(`  - ID: ${row.Id}, Time: ${row.Time}s, User: ${row.User}`);
    });
    
    return rows;
  } catch (error) {
    console.error('Error checking process list:', error);
  }
}

/**
 * Kill long-running sleep connections
 */
async function killSleepConnections(maxTime = 60) {
  try {
    const [rows] = await db.execute('SHOW FULL PROCESSLIST');
    const sleepConnections = rows.filter(row => row.Command === 'Sleep' && row.Time > maxTime);
    
    if (sleepConnections.length > 0) {
      console.log(`\nKilling ${sleepConnections.length} sleep connections older than ${maxTime} seconds...`);
      
      for (const conn of sleepConnections) {
        try {
          await db.execute(`KILL ${conn.Id}`);
          console.log(`  - Killed connection ${conn.Id} (running for ${conn.Time}s)`);
        } catch (killError) {
          console.error(`  - Failed to kill connection ${conn.Id}:`, killError.message);
        }
      }
    } else {
      console.log('\nNo long-running sleep connections to kill.');
    }
  } catch (error) {
    console.error('Error killing sleep connections:', error);
  }
}

module.exports = {
  showProcessList,
  killSleepConnections
};