#!/bin/bash

# Enhanced Video-to-Screenshot Deployment Script

echo "🚀 Deploying Enhanced Video to Screenshot Extractor..."

# Check if files exist
required_files=("index.html" "style.css" "app.js" "README.md")
missing_files=()

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -ne 0 ]; then
    echo "❌ Missing required files:"
    printf '   %s
' "${missing_files[@]}"
    exit 1
fi

echo "✅ All required files found"

# Create deployment directory
echo "📁 Creating deployment directory..."
rm -rf deploy
mkdir -p deploy

# Copy files
echo "📋 Copying files to deploy directory..."
cp index.html deploy/
cp style.css deploy/
cp app.js deploy/
cp README.md deploy/
cp package.json deploy/
cp .gitignore deploy/

# Create a simple deployment info file
cat > deploy/deployment-info.txt << EOF
Enhanced Video-to-Screenshot Extractor
Deployment Date: $(date)
Version: 2.0.0

Features:
✅ Interval Screenshots
✅ Smart Frame Selection  
✅ Auto-Delete After Download
✅ Bulk Operations
✅ Enhanced Keyboard Shortcuts
✅ Visual Selection Feedback

Files Included:
- index.html (Main application)
- style.css (Enhanced styling)
- app.js (Enhanced functionality)
- README.md (Documentation)
- package.json (Project config)
- .gitignore (Git ignore rules)

To run:
1. Open index.html in browser, or
2. Run: python -m http.server 8000
3. Open: http://localhost:8000

JSZip is loaded from CDN automatically.
EOF

echo "📦 Files copied to deploy/ directory"
echo "✅ Deployment package ready!"

# Optional: Test if Python is available for local server
if command -v python3 &> /dev/null; then
    echo ""
    echo "🌐 Starting local server for testing..."
    echo "📋 Open http://localhost:8000 in your browser"
    echo "⏹️  Press Ctrl+C to stop server"
    cd deploy && python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo ""
    echo "🌐 Starting local server for testing..."
    echo "📋 Open http://localhost:8000 in your browser"
    echo "⏹️  Press Ctrl+C to stop server"
    cd deploy && python -m http.server 8000
else
    echo ""
    echo "⚠️  Python not found for local server"
    echo "📋 You can:"
    echo "   1. Open deploy/index.html directly in browser"
    echo "   2. Upload deploy/ folder to web hosting"
    echo "   3. Use: npx serve deploy/"
fi