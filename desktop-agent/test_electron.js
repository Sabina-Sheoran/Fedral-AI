// Test script to debug electron module resolution
console.log('=== Electron Module Debug ===');
console.log('process.type:', process.type);
console.log('process.versions.electron:', process.versions.electron);

const electron = require('electron');
console.log('typeof electron:', typeof electron);
console.log('electron value:', typeof electron === 'string' ? electron : 'object');

if (typeof electron === 'object' && electron.app) {
    console.log('SUCCESS: electron.app is available');
    const { app } = electron;
    app.whenReady().then(() => {
        console.log('App ready!');
        app.quit();
    });
} else {
    console.log('FAIL: electron.app is not available');
    console.log('Keys:', Object.keys(electron).slice(0, 10));
    process.exit(1);
}
