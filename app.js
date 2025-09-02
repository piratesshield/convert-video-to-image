class VideoToScreenshotApp {
    constructor() {
        this.video = null;
        this.canvas = null;
        this.ctx = null;
        this.extractedFrames = [];
        this.currentVideoFile = null;
        this.isExtracting = false;
        this.frameRate = 30;
        this.videoMetadata = {};
        this.selectedFrames = new Set();

        this.init();
    }

    init() {
        this.setupElements();
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.canvas = document.getElementById('extractionCanvas');
        this.ctx = this.canvas.getContext('2d');
        console.log('🚀 Video to Screenshot App initialized');
    }

    setupElements() {
        this.uploadArea = document.getElementById('uploadArea');
        this.videoInput = document.getElementById('videoInput');
        this.uploadProgress = document.getElementById('uploadProgress');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');

        this.videoSection = document.getElementById('videoSection');
        this.videoPlayer = document.getElementById('videoPlayer');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevFrameBtn = document.getElementById('prevFrameBtn');
        this.nextFrameBtn = document.getElementById('nextFrameBtn');
        this.seekBar = document.getElementById('seekBar');
        this.currentTimeDisplay = document.getElementById('currentTime');
        this.durationDisplay = document.getElementById('duration');
        this.currentFrameDisplay = document.getElementById('currentFrame');
        this.jumpToTime = document.getElementById('jumpToTime');
        this.jumpBtn = document.getElementById('jumpBtn');

        this.metaDuration = document.getElementById('metaDuration');
        this.metaResolution = document.getElementById('metaResolution');
        this.metaFrameRate = document.getElementById('metaFrameRate');
        this.metaFileSize = document.getElementById('metaFileSize');

        this.extractionSection = document.getElementById('extractionSection');
        this.extractCurrentBtn = document.getElementById('extractCurrentBtn');
        this.extractMultipleBtn = document.getElementById('extractMultipleBtn');
        this.extractAllBtn = document.getElementById('extractAllBtn');
        this.extractIntervalBtn = document.getElementById('extractIntervalBtn');
        this.startTime = document.getElementById('startTime');
        this.endTime = document.getElementById('endTime');
        this.interval = document.getElementById('interval');
        this.maxFrames = document.getElementById('maxFrames');
        this.intervalSeconds = document.getElementById('intervalSeconds');

        this.imageFormat = document.getElementById('imageFormat');
        this.jpegQuality = document.getElementById('jpegQuality');
        this.qualityDisplay = document.getElementById('qualityDisplay');
        this.outputWidth = document.getElementById('outputWidth');
        this.outputHeight = document.getElementById('outputHeight');
        this.autoDeleteAfterDownload = document.getElementById('autoDeleteAfterDownload');

        this.resultsSection = document.getElementById('resultsSection');
        this.frameCount = document.getElementById('frameCount');
        this.selectedCount = document.getElementById('selectedCount');
        this.downloadAllBtn = document.getElementById('downloadAllBtn');
        this.downloadSelectedBtn = document.getElementById('downloadSelectedBtn');
        this.deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        this.selectAllBtn = document.getElementById('selectAllBtn');
        this.deselectAllBtn = document.getElementById('deselectAllBtn');
        this.framesGrid = document.getElementById('framesGrid');

        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.loadingText = document.getElementById('loadingText');
    }

    setupEventListeners() {
        this.uploadArea.addEventListener('click', () => this.videoInput.click());
        this.uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        this.uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        this.uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        this.videoInput.addEventListener('change', this.handleFileSelect.bind(this));

        this.playPauseBtn.addEventListener('click', this.togglePlayPause.bind(this));
        this.prevFrameBtn.addEventListener('click', this.previousFrame.bind(this));
        this.nextFrameBtn.addEventListener('click', this.nextFrame.bind(this));
        this.seekBar.addEventListener('input', this.handleSeek.bind(this));
        this.jumpBtn.addEventListener('click', this.jumpToSpecificTime.bind(this));
        this.jumpToTime.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.jumpToSpecificTime();
        });

        this.videoPlayer.addEventListener('loadedmetadata', this.handleVideoLoaded.bind(this));
        this.videoPlayer.addEventListener('timeupdate', this.handleTimeUpdate.bind(this));
        this.videoPlayer.addEventListener('play', () => this.playPauseBtn.textContent = '⏸️');
        this.videoPlayer.addEventListener('pause', () => this.playPauseBtn.textContent = '▶️');

        this.extractCurrentBtn.addEventListener('click', this.extractCurrentFrame.bind(this));
        this.extractMultipleBtn.addEventListener('click', this.extractMultipleFrames.bind(this));
        this.extractAllBtn.addEventListener('click', this.extractAllFrames.bind(this));
        this.extractIntervalBtn.addEventListener('click', this.extractByInterval.bind(this));

        this.jpegQuality.addEventListener('input', () => {
            this.qualityDisplay.textContent = Math.round(this.jpegQuality.value * 100) + '%';
        });

        this.downloadAllBtn.addEventListener('click', this.downloadAllFrames.bind(this));
        this.downloadSelectedBtn.addEventListener('click', this.downloadSelectedFrames.bind(this));
        this.deleteSelectedBtn.addEventListener('click', this.deleteSelectedFrames.bind(this));
        this.clearAllBtn.addEventListener('click', this.clearAllFrames.bind(this));
        this.selectAllBtn.addEventListener('click', this.selectAllFrames.bind(this));
        this.deselectAllBtn.addEventListener('click', this.deselectAllFrames.bind(this));

        document.addEventListener('dragover', (e) => e.preventDefault());
        document.addEventListener('drop', (e) => e.preventDefault());
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (!this.video) return;

            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

            switch (e.key) {
                case ' ':
                    e.preventDefault();
                    this.togglePlayPause();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousFrame();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextFrame();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.jumpRelative(10);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.jumpRelative(-10);
                    break;
                case 'Enter':
                    e.preventDefault();
                    this.extractCurrentFrame();
                    break;
                case 'Delete':
                case 'Backspace':
                    e.preventDefault();
                    this.deleteSelectedFrames();
                    break;
                case 'a':
                case 'A':
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        this.selectAllFrames();
                    }
                    break;
                case 'r':
                case 'R':
                    e.preventDefault();
                    this.resetApp();
                    break;
                case 'f':
                case 'F':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
            }
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.loadVideo(files[0]);
        }
    }

    handleFileSelect(e) {
        const files = e.target.files;
        if (files.length > 0) {
            this.loadVideo(files[0]);
        }
    }

    async loadVideo(file) {
        if (!this.validateVideoFile(file)) return;

        this.currentVideoFile = file;
        this.showLoading('Loading video...');

        try {
            const videoURL = URL.createObjectURL(file);
            this.videoPlayer.src = videoURL;

            await this.waitForVideoLoad();

            this.videoSection.style.display = 'block';
            this.extractionSection.style.display = 'block';

            this.updateVideoMetadata(file);

            this.endTime.value = Math.min(this.videoPlayer.duration, 10);
            this.jumpToTime.max = this.videoPlayer.duration;
            this.intervalSeconds.value = 5;

            this.hideLoading();
            this.showSuccess('Video loaded successfully!');

        } catch (error) {
            this.hideLoading();
            this.showError('Error loading video: ' + error.message);
        }
    }

    validateVideoFile(file) {
        const maxSize = 200 * 1024 * 1024;
        const validTypes = ['video/mp4', 'video/webm', 'video/avi', 'video/quicktime'];

        if (file.size > maxSize) {
            this.showError('File too large. Maximum size is 200MB.');
            return false;
        }

        if (!validTypes.includes(file.type)) {
            this.showError('Invalid file type. Please use MP4, WebM, AVI, or MOV.');
            return false;
        }

        return true;
    }

    waitForVideoLoad() {
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject(new Error('Video load timeout'));
            }, 30000);

            this.videoPlayer.onloadedmetadata = () => {
                clearTimeout(timeout);
                resolve();
            };

            this.videoPlayer.onerror = () => {
                clearTimeout(timeout);
                reject(new Error('Video load error'));
            };
        });
    }

    handleVideoLoaded() {
        this.video = this.videoPlayer;
        this.setupCanvas();
        this.detectFrameRate();
        this.updateTimeDisplays();
        this.seekBar.max = this.video.duration;
    }

    setupCanvas() {
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;

        this.outputWidth.placeholder = this.video.videoWidth;
        this.outputHeight.placeholder = this.video.videoHeight;
    }

    detectFrameRate() {
        this.frameRate = 30;
        console.log(`Estimated frame rate: ${this.frameRate} fps`);
    }

    updateVideoMetadata(file) {
        const duration = this.formatTime(this.video.duration);
        const resolution = `${this.video.videoWidth} × ${this.video.videoHeight}`;
        const fileSize = this.formatFileSize(file.size);

        this.metaDuration.textContent = duration;
        this.metaResolution.textContent = resolution;
        this.metaFrameRate.textContent = this.frameRate;
        this.metaFileSize.textContent = fileSize;

        this.videoMetadata = {
            duration: this.video.duration,
            width: this.video.videoWidth,
            height: this.video.videoHeight,
            frameRate: this.frameRate,
            fileSize: file.size
        };
    }
    togglePlayPause() {
        if (!this.video) return;

        if (this.video.paused) {
            this.video.play();
        } else {
            this.video.pause();
        }
    }

    previousFrame() {
        if (!this.video) return;

        const frameTime = 1 / this.frameRate;
        this.video.currentTime = Math.max(0, this.video.currentTime - frameTime);
    }

    nextFrame() {
        if (!this.video) return;

        const frameTime = 1 / this.frameRate;
        this.video.currentTime = Math.min(this.video.duration, this.video.currentTime + frameTime);
    }

    handleSeek(e) {
        if (!this.video) return;

        const time = (e.target.value / 100) * this.video.duration;
        this.video.currentTime = time;
    }

    jumpToSpecificTime() {
        if (!this.video) return;

        const time = parseFloat(this.jumpToTime.value);
        if (isNaN(time) || time < 0 || time > this.video.duration) {
            this.showError('Invalid time value');
            return;
        }

        this.video.currentTime = time;
    }

    jumpRelative(seconds) {
        if (!this.video) return;

        const newTime = this.video.currentTime + seconds;
        this.video.currentTime = Math.max(0, Math.min(this.video.duration, newTime));
    }

    handleTimeUpdate() {
        if (!this.video) return;

        this.updateTimeDisplays();
        this.updateSeekBar();
        this.updateFrameCounter();
    }

    updateTimeDisplays() {
        if (!this.video) return;

        this.currentTimeDisplay.textContent = this.formatTime(this.video.currentTime);
        this.durationDisplay.textContent = this.formatTime(this.video.duration);
    }

    updateSeekBar() {
        if (!this.video) return;

        const percentage = (this.video.currentTime / this.video.duration) * 100;
        this.seekBar.value = percentage;
    }

    updateFrameCounter() {
        if (!this.video) return;

        const frameNumber = Math.floor(this.video.currentTime * this.frameRate);
        this.currentFrameDisplay.textContent = frameNumber;
    }

    toggleFullscreen() {
        if (!this.video) return;

        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            this.videoPlayer.requestFullscreen();
        }
    }

    async extractCurrentFrame() {
        if (!this.video || this.isExtracting) return;

        this.isExtracting = true;
        this.showLoading('Extracting frame...');

        try {
            const frameData = await this.captureFrame();
            const timestamp = this.video.currentTime;

            const frame = {
                id: Date.now(),
                timestamp: timestamp,
                imageData: frameData,
                filename: `frame_${this.formatTimestamp(timestamp)}.${this.getOutputFormat()}`
            };

            this.addExtractedFrame(frame);
            this.showSuccess('Frame extracted successfully!');

        } catch (error) {
            this.showError('Error extracting frame: ' + error.message);
        } finally {
            this.isExtracting = false;
            this.hideLoading();
        }
    }

    async extractMultipleFrames() {
        if (!this.video || this.isExtracting) return;

        const start = parseFloat(this.startTime.value) || 0;
        const end = parseFloat(this.endTime.value) || this.video.duration;
        const interval = parseFloat(this.interval.value) || 1;

        if (start >= end || interval <= 0) {
            this.showError('Invalid time range or interval');
            return;
        }

        this.isExtracting = true;
        const timestamps = [];

        for (let time = start; time <= end; time += interval) {
            if (time <= this.video.duration) {
                timestamps.push(time);
            }
        }

        await this.extractFramesAtTimestamps(timestamps);
    }

    async extractAllFrames() {
        if (!this.video || this.isExtracting) return;

        const maxFrames = parseInt(this.maxFrames.value) || 50;
        const interval = this.video.duration / maxFrames;

        const timestamps = [];
        for (let i = 0; i < maxFrames; i++) {
            const time = i * interval;
            if (time <= this.video.duration) {
                timestamps.push(time);
            }
        }

        await this.extractFramesAtTimestamps(timestamps);
    }

    async extractByInterval() {
        if (!this.video || this.isExtracting) return;

        const intervalSec = parseFloat(this.intervalSeconds.value) || 5;

        if (intervalSec <= 0) {
            this.showError('Interval must be greater than 0 seconds');
            return;
        }

        this.isExtracting = true;
        const timestamps = [];

        for (let time = 0; time <= this.video.duration; time += intervalSec) {
            timestamps.push(Math.min(time, this.video.duration));
        }

        await this.extractFramesAtTimestamps(timestamps);
    }

    async extractFramesAtTimestamps(timestamps) {
        this.isExtracting = true;

        try {
            this.showLoading(`Extracting ${timestamps.length} frames...`);

            for (let i = 0; i < timestamps.length; i++) {
                const timestamp = timestamps[i];

                const progress = ((i + 1) / timestamps.length) * 100;
                this.loadingText.textContent = `Extracting frame ${i + 1} of ${timestamps.length} (${Math.round(progress)}%)`;

                await this.seekToTime(timestamp);

                const frameData = await this.captureFrame();

                const frame = {
                    id: Date.now() + i,
                    timestamp: timestamp,
                    imageData: frameData,
                    filename: `frame_${this.formatTimestamp(timestamp)}.${this.getOutputFormat()}`
                };

                this.addExtractedFrame(frame);

                await this.delay(50);
            }

            this.showSuccess(`Successfully extracted ${timestamps.length} frames!`);

        } catch (error) {
            this.showError('Error during batch extraction: ' + error.message);
        } finally {
            this.isExtracting = false;
            this.hideLoading();
        }
    }

    async seekToTime(timestamp) {
        return new Promise((resolve) => {
            this.video.currentTime = timestamp;

            const onSeeked = () => {
                this.video.removeEventListener('seeked', onSeeked);
                resolve();
            };

            this.video.addEventListener('seeked', onSeeked);

            setTimeout(resolve, 1000);
        });
    }

    async captureFrame() {
        return new Promise((resolve) => {
            if (this.video.readyState < 2) {
                this.video.addEventListener('canplay', () => {
                    this.performCapture(resolve);
                }, { once: true });
            } else {
                this.performCapture(resolve);
            }
        });
    }

    performCapture(resolve) {
        const outputWidth = parseInt(this.outputWidth.value) || this.video.videoWidth;
        const outputHeight = parseInt(this.outputHeight.value) || this.video.videoHeight;

        this.canvas.width = outputWidth;
        this.canvas.height = outputHeight;

        this.ctx.drawImage(this.video, 0, 0, outputWidth, outputHeight);

        const format = this.getOutputFormat();
        let imageData;

        if (format === 'jpeg') {
            const quality = parseFloat(this.jpegQuality.value) || 0.9;
            imageData = this.canvas.toDataURL('image/jpeg', quality);
        } else {
            imageData = this.canvas.toDataURL('image/png');
        }

        resolve(imageData);
    }

    getOutputFormat() {
        return this.imageFormat.value || 'png';
    }

    addExtractedFrame(frame) {
        this.extractedFrames.push(frame);
        this.updateFrameCounts();
        this.renderFrameItem(frame);
        this.showResultsSection();
    }

    renderFrameItem(frame) {
        const frameElement = document.createElement('div');
        frameElement.className = 'frame-item';
        frameElement.dataset.frameId = frame.id;

        frameElement.innerHTML = `
            <div class="frame-checkbox">
                <input type="checkbox" id="checkbox_${frame.id}" onchange="app.toggleFrameSelection(${frame.id})">
            </div>
            <img src="${frame.imageData}" alt="Frame at ${this.formatTime(frame.timestamp)}" class="frame-preview" onclick="app.toggleFrameSelection(${frame.id})">
            <div class="frame-info">
                <div>Time: ${this.formatTime(frame.timestamp)}</div>
                <div>Frame: ${Math.floor(frame.timestamp * this.frameRate)}</div>
            </div>
            <div class="frame-actions">
                <button class="frame-btn download" onclick="app.downloadFrame(${frame.id})">📥 Download</button>
                <button class="frame-btn delete" onclick="app.deleteFrame(${frame.id})">🗑️ Delete</button>
            </div>
        `;

        this.framesGrid.appendChild(frameElement);
    }

    toggleFrameSelection(frameId) {
        const checkbox = document.getElementById(`checkbox_${frameId}`);
        const frameElement = document.querySelector(`[data-frame-id="${frameId}"]`);

        if (this.selectedFrames.has(frameId)) {
            this.selectedFrames.delete(frameId);
            checkbox.checked = false;
            frameElement.classList.remove('selected');
        } else {
            this.selectedFrames.add(frameId);
            checkbox.checked = true;
            frameElement.classList.add('selected');
        }

        this.updateFrameCounts();
    }

    selectAllFrames() {
        this.selectedFrames.clear();
        this.extractedFrames.forEach(frame => {
            this.selectedFrames.add(frame.id);
            const checkbox = document.getElementById(`checkbox_${frame.id}`);
            const frameElement = document.querySelector(`[data-frame-id="${frame.id}"]`);

            if (checkbox) checkbox.checked = true;
            if (frameElement) frameElement.classList.add('selected');
        });

        this.updateFrameCounts();
        this.showSuccess(`Selected all ${this.extractedFrames.length} frames`);
    }

    deselectAllFrames() {
        this.selectedFrames.clear();
        this.extractedFrames.forEach(frame => {
            const checkbox = document.getElementById(`checkbox_${frame.id}`);
            const frameElement = document.querySelector(`[data-frame-id="${frame.id}"]`);

            if (checkbox) checkbox.checked = false;
            if (frameElement) frameElement.classList.remove('selected');
        });

        this.updateFrameCounts();
        this.showSuccess('Deselected all frames');
    }

    downloadFrame(frameId) {
        const frame = this.extractedFrames.find(f => f.id === frameId);
        if (!frame) return;

        const link = document.createElement('a');
        link.download = frame.filename;
        link.href = frame.imageData;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showSuccess('Frame downloaded successfully!');

        if (this.autoDeleteAfterDownload && this.autoDeleteAfterDownload.checked) {
            this.deleteFrame(frameId);
        }
    }

    async downloadSelectedFrames() {
        if (this.selectedFrames.size === 0) {
            this.showError('No frames selected for download');
            return;
        }

        const selectedFramesList = this.extractedFrames.filter(f => this.selectedFrames.has(f.id));

        if (selectedFramesList.length === 1) {
            this.downloadFrame(selectedFramesList[0].id);
        } else {
            await this.downloadFramesAsZip(selectedFramesList);
        }

        if (this.autoDeleteAfterDownload && this.autoDeleteAfterDownload.checked) {
            this.deleteSelectedFrames();
        }
    }

    deleteFrame(frameId) {
        const frameIndex = this.extractedFrames.findIndex(f => f.id === frameId);
        if (frameIndex === -1) return;

        this.extractedFrames.splice(frameIndex, 1);
        this.selectedFrames.delete(frameId);
        this.updateFrameCounts();
        this.renderFramesGrid();

        this.showSuccess('Frame deleted successfully!');
    }

    deleteSelectedFrames() {
        if (this.selectedFrames.size === 0) {
            this.showError('No frames selected for deletion');
            return;
        }

        const selectedCount = this.selectedFrames.size;
        const confirmMessage = `Are you sure you want to delete ${selectedCount} selected frame(s)?`;

        if (confirm(confirmMessage)) {
            this.extractedFrames = this.extractedFrames.filter(f => !this.selectedFrames.has(f.id));
            this.selectedFrames.clear();

            this.updateFrameCounts();
            this.renderFramesGrid();

            this.showSuccess(`Deleted ${selectedCount} frames successfully!`);
        }
    }

    async downloadAllFrames() {
        if (this.extractedFrames.length === 0) {
            this.showError('No frames to download');
            return;
        }

        await this.downloadFramesAsZip(this.extractedFrames);

        if (this.autoDeleteAfterDownload && this.autoDeleteAfterDownload.checked) {
            this.clearAllFrames();
        }
    }

    async downloadFramesAsZip(framesList) {
        this.showLoading('Creating ZIP file...');

        try {
            const zip = new JSZip();

            for (const frame of framesList) {
                const base64Data = frame.imageData.split(',')[1];
                zip.file(frame.filename, base64Data, { base64: true });
            }

            const zipBlob = await zip.generateAsync({ type: 'blob' });

            const link = document.createElement('a');
            link.download = `extracted_frames_${Date.now()}.zip`;
            link.href = URL.createObjectURL(zipBlob);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            this.showSuccess(`${framesList.length} frames downloaded as ZIP!`);

        } catch (error) {
            this.showError('Error creating ZIP file: ' + error.message);
        } finally {
            this.hideLoading();
        }
    }

    clearAllFrames() {
        if (this.extractedFrames.length === 0) return;

        if (confirm('Are you sure you want to clear all extracted frames?')) {
            this.extractedFrames = [];
            this.selectedFrames.clear();
            this.updateFrameCounts();
            this.renderFramesGrid();
            this.showSuccess('All frames cleared!');
        }
    }

    updateFrameCounts() {
        this.frameCount.textContent = this.extractedFrames.length;
        if (this.selectedCount) {
            this.selectedCount.textContent = this.selectedFrames.size;
        }
    }

    renderFramesGrid() {
        this.framesGrid.innerHTML = '';
        this.extractedFrames.forEach(frame => {
            this.renderFrameItem(frame);

            if (this.selectedFrames.has(frame.id)) {
                const checkbox = document.getElementById(`checkbox_${frame.id}`);
                const frameElement = document.querySelector(`[data-frame-id="${frame.id}"]`);

                if (checkbox) checkbox.checked = true;
                if (frameElement) frameElement.classList.add('selected');
            }
        });
    }

    showResultsSection() {
        this.resultsSection.style.display = 'block';
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    formatTimestamp(seconds) {
        const totalSeconds = Math.floor(seconds);
        const minutes = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        const milliseconds = Math.floor((seconds - totalSeconds) * 1000);
        return `${minutes.toString().padStart(2, '0')}-${secs.toString().padStart(2, '0')}-${milliseconds.toString().padStart(3, '0')}`;
    }

    formatFileSize(bytes) {
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        if (bytes === 0) return '0 Bytes';
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    showLoading(message = 'Loading...') {
        this.loadingText.textContent = message;
        this.loadingOverlay.style.display = 'flex';
    }

    hideLoading() {
        this.loadingOverlay.style.display = 'none';
    }

    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    showError(message) {
        this.showNotification(message, 'error');
        console.error(message);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            font-weight: bold;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    resetApp() {
        if (confirm('Are you sure you want to reset the application? This will clear all data.')) {
            if (this.video && this.video.src) {
                URL.revokeObjectURL(this.video.src);
            }

            this.video = null;
            this.currentVideoFile = null;
            this.extractedFrames = [];
            this.selectedFrames.clear();
            this.isExtracting = false;

            this.videoSection.style.display = 'none';
            this.extractionSection.style.display = 'none';
            this.resultsSection.style.display = 'none';
            this.videoInput.value = '';
            this.framesGrid.innerHTML = '';

            this.showSuccess('Application reset successfully!');
        }
    }
}

if (typeof JSZip === 'undefined') {
    window.JSZip = class {
        constructor() {
            this.files = {};
        }

        file(name, data, options = {}) {
            this.files[name] = { data, options };
        }

        async generateAsync(options) {
            throw new Error('JSZip library not loaded. Please include JSZip for bulk download functionality.');
        }
    };
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new VideoToScreenshotApp();
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = VideoToScreenshotApp;
}