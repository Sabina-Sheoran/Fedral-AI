#!/bin/bash

# Fix "App is damaged and can't be opened" error
echo "Fixing permissions for FEDRAL AI Agent..."

APP_PATH="/Applications/FEDRAL AI Agent.app"

if [ -d "$APP_PATH" ]; then
    sudo xattr -cr "$APP_PATH"
    echo "✅ Successfully fixed permissions! You can now open the app."
else
    echo "❌ App not found in Applications folder."
    echo "Please drag the app to your Applications folder first."
    echo "If you haven't installed it yet, open the .dmg file and drag the icon to Applications."
fi
