# 📹 Video to Screenshot Extractor - Enhanced Edition

A powerful, AI-free video frame extraction tool with advanced deletion controls and interval-based screenshots. Extract frames from videos with precision control and privacy - now with smart deletion and bulk operations.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![No Dependencies](https://img.shields.io/badge/dependencies-jszip-orange.svg)

## ✨ Enhanced Features

### 🎯 Core Functionality
- **Drag & Drop Upload**: Easy video file loading
- **Frame-by-Frame Navigation**: Precise control with arrow keys
- **Multiple Extraction Methods**: Single, interval, or bulk extraction
- **Format Support**: MP4, WebM, AVI, MOV input; PNG/JPEG output
- **Batch Download**: ZIP compression for multiple frames

### 🚀 NEW: Enhanced Features
- **📸 Interval Screenshots**: Extract frames at custom second intervals throughout entire video
- **🎯 Smart Selection**: Multi-select frames with checkboxes and bulk operations
- **🗑️ Auto-Delete**: Automatically delete frames after downloading them
- **📦 Bulk Operations**: Download/delete selected frames with confirmation
- **⌨️ Enhanced Shortcuts**: Keyboard shortcuts for selection and deletion

## 🚀 Quick Start

### Method 1: Direct Use
1. Download and extract the ZIP file
2. Open `index.html` in any modern web browser
3. Start extracting frames with enhanced features!

### Method 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Then open http://localhost:8000
```

## 📖 How to Use - Enhanced Edition

### 1. Upload Video
- **Drag & drop** or **click** to select video file
- Supported: MP4, WebM, AVI, MOV (Max: 200MB)

### 2. Extract Frames

#### 📸 **Interval Screenshots** (NEW!)
- Set custom interval in seconds (e.g., 5 seconds)
- Extract screenshots throughout entire video automatically
- Perfect for time-lapse previews or systematic analysis

#### 🎯 **Smart Selection** (NEW!)
- Click frames or checkboxes to select multiple
- Use "Select All" / "Deselect All" buttons
- Visual feedback with green highlighting

#### 🗑️ **Auto-Delete** (NEW!)
- Enable "Auto-delete after download" in settings
- Frames automatically deleted after downloading
- Keeps workspace clean and organized

### 3. Bulk Operations
- **Download Selected**: Download only selected frames as ZIP
- **Delete Selected**: Remove selected frames with confirmation
- **Clear All**: Remove all frames with confirmation

## ⌨️ Enhanced Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play/Pause video |
| `←` `→` | Previous/Next frame |
| `↑` `↓` | Jump ±10 seconds |
| `Enter` | Extract current frame |
| `Delete` | **NEW:** Delete selected frames |
| `Ctrl+A` | **NEW:** Select all frames |
| `R` | Reset application |

## 🎯 Enhanced Use Cases

### Interval Screenshots
- **Time-lapse Previews**: Extract every 10 seconds for quick overview
- **Systematic Analysis**: Regular intervals for consistent sampling
- **Tutorial Screenshots**: Key moments at specified intervals

### Bulk Management
- **Large Video Processing**: Extract hundreds of frames efficiently
- **Selective Downloads**: Choose only the best frames
- **Organized Workflow**: Auto-delete keeps interface clean

## 🔧 Technical Features

### Enhanced Architecture
- **Selection Management**: Efficient multi-select with Set data structure
- **Auto-Cleanup**: Automatic resource management after downloads
- **Bulk Operations**: Non-blocking batch processing with progress
- **Enhanced UI**: Real-time selection counts and visual feedback

### Browser Compatibility
- Chrome/Edge: Full support (recommended)
- Firefox: Full support
- Safari: Full support (iOS 14.3+)
- Mobile: Responsive design

## 📁 Files Included

- `index.html` - Enhanced main application interface
- `style.css` - Updated styling with new features
- `app.js` - Enhanced JavaScript with new functionality
- `README.md` - This documentation
- `package.json` - Project configuration
- `.gitignore` - Git ignore rules
- `deploy.sh` - Deployment script
- `example-basic.html` - Basic usage example

## 🎉 What's New in Enhanced Version

### ✅ Major Enhancements
- **Interval Screenshots**: Extract every X seconds automatically
- **Smart Frame Selection**: Multi-select with checkboxes
- **Auto-Delete System**: Automatic cleanup after downloads
- **Bulk Operations**: Process multiple frames efficiently
- **Enhanced Keyboard Shortcuts**: More efficient workflow
- **Visual Selection Feedback**: Green highlighting for selected frames
- **JSZip Integration**: Automated ZIP file creation

### 📊 Statistics
- **4 Extraction Methods**: Single, Multiple, Interval, All Frames
- **7 Bulk Operations**: Select All, Deselect, Download Selected, etc.
- **10+ Keyboard Shortcuts**: Enhanced workflow efficiency
- **Auto-Cleanup**: Smart memory and workspace management

## 📞 Support & Usage

### Getting Started
1. Extract the ZIP file to any folder
2. Open `index.html` in your browser
3. Upload a video and start extracting!

### Troubleshooting
- **Large files**: Try smaller videos first
- **Slow performance**: Close other browser tabs
- **Download issues**: Check browser pop-up settings

## 📄 License

MIT License - Free for personal and commercial use.

---

**🚀 Enhanced video frame extraction with smart controls and bulk operations!**

Built with HTML5, Canvas API, and JavaScript - No AI, no servers, unlimited processing.