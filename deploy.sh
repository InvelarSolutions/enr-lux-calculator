#!/bin/bash

# ENR LUX Calculator - Easy Deploy Script

echo "🚀 ENR LUX Calculator Deployment"
echo "================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit - ENR LUX Calculator"
    echo "✅ Git initialized"
    echo ""
    echo "📋 Next steps:"
    echo "1. Create a GitHub repository at: https://github.com/new"
    echo "2. Run these commands:"
    echo ""
    echo "   git remote add origin https://github.com/YOUR-USERNAME/enr-lux-calculator.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "3. Then deploy to Netlify at: https://app.netlify.com"
else
    echo "✅ Git already initialized"
    echo ""
    read -p "Do you want to commit and push changes? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add .
        git commit -m "Update calculator - $(date +%Y-%m-%d)"
        git push
        echo "✅ Changes pushed to GitHub"
    fi
fi

echo ""
echo "🌐 Your calculator is ready to deploy!"
echo "Visit: https://app.netlify.com to connect your GitHub repo"
