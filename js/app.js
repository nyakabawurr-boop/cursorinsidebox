// ============================================
// DataInsight AI - Main Application Logic
// ============================================

let currentData = null;
let parsedData = null;
let columnNames = [];

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupFileUpload();
    setupNavigation();
}

// File Upload Setup
function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const fileInfo = document.getElementById('fileInfo');
    const fileName = document.getElementById('fileName');

    // Click to upload
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });
}

// Handle file upload
async function handleFile(file) {
    const fileName = file.name;
    const fileExtension = fileName.split('.').pop().toLowerCase();

    // Show file info
    document.getElementById('fileName').textContent = fileName;
    document.getElementById('fileInfo').style.display = 'block';

    // Show loading
    showLoading();

    try {
        if (fileExtension === 'csv') {
            await parseCSV(file);
        } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
            await parseExcel(file);
        } else {
            alert('Unsupported file format. Please upload a CSV or Excel file.');
            return;
        }

        // Process data
        if (parsedData && parsedData.length > 0) {
            currentData = parsedData;
            columnNames = Object.keys(parsedData[0]);
            
            // Show analysis dashboard
            document.getElementById('analysisDashboard').style.display = 'block';
            
            // Scroll to dashboard
            document.getElementById('analysisDashboard').scrollIntoView({ behavior: 'smooth' });
            
            // Initialize analysis
            initializeAnalysis();
        } else {
            alert('Error: Could not parse the file. Please check the file format.');
        }
    } catch (error) {
        console.error('Error processing file:', error);
        alert('Error processing file: ' + error.message);
    }
}

// Parse CSV file
function parseCSV(file) {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                if (results.errors.length > 0) {
                    console.warn('CSV parsing warnings:', results.errors);
                }
                parsedData = results.data;
                resolve();
            },
            error: (error) => {
                reject(error);
            }
        });
    });
}

// Parse Excel file
function parseExcel(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                parsedData = XLSX.utils.sheet_to_json(worksheet);
                resolve();
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

// Remove file
function removeFile() {
    currentData = null;
    parsedData = null;
    columnNames = [];
    document.getElementById('fileInput').value = '';
    document.getElementById('fileInfo').style.display = 'none';
    document.getElementById('analysisDashboard').style.display = 'none';
}

// Show loading indicator
function showLoading() {
    // Could add a loading spinner here
    console.log('Loading...');
}

// Initialize analysis
function initializeAnalysis() {
    // Load overview
    loadOverview();
    
    // Load EDA
    loadEDA();
    
    // Load insights
    loadInsights();
}

// Load overview tab
function loadOverview() {
    const overviewContent = document.getElementById('overviewContent');
    
    if (!currentData || currentData.length === 0) {
        overviewContent.innerHTML = '<p>No data available.</p>';
        return;
    }

    const numRows = currentData.length;
    const numCols = columnNames.length;
    
    // Get data types
    const dataTypes = getDataTypes();
    const numericCols = dataTypes.numeric.length;
    const categoricalCols = dataTypes.categorical.length;
    
    // Check for missing values
    const missingCount = countMissingValues();
    
    overviewContent.innerHTML = `
        <div class="overview-card">
            <h4><i class="fas fa-table"></i> Dataset Size</h4>
            <p><strong>${numRows.toLocaleString()}</strong> rows × <strong>${numCols}</strong> columns</p>
        </div>
        <div class="overview-card">
            <h4><i class="fas fa-list"></i> Columns</h4>
            <p><strong>${numericCols}</strong> numeric, <strong>${categoricalCols}</strong> categorical</p>
        </div>
        <div class="overview-card">
            <h4><i class="fas fa-exclamation-circle"></i> Missing Values</h4>
            <p><strong>${missingCount}</strong> missing values found</p>
        </div>
        <div class="overview-card">
            <h4><i class="fas fa-check-circle"></i> Data Quality</h4>
            <p>${missingCount === 0 ? 'Excellent' : missingCount < numRows * 0.1 ? 'Good' : 'Needs Attention'}</p>
        </div>
    `;
}

// Get data types
function getDataTypes() {
    const numeric = [];
    const categorical = [];
    
    columnNames.forEach(col => {
        const sample = currentData.find(row => row[col] !== null && row[col] !== undefined && row[col] !== '');
        if (sample !== undefined) {
            const value = sample[col];
            if (typeof value === 'number' || !isNaN(parseFloat(value))) {
                numeric.push(col);
            } else {
                categorical.push(col);
            }
        } else {
            categorical.push(col);
        }
    });
    
    return { numeric, categorical };
}

// Count missing values
function countMissingValues() {
    let count = 0;
    currentData.forEach(row => {
        columnNames.forEach(col => {
            const value = row[col];
            if (value === null || value === undefined || value === '' || value === 'NaN') {
                count++;
            }
        });
    });
    return count;
}

// Tab switching
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
        const onclickAttr = btn.getAttribute('onclick') || '';
        if (onclickAttr.includes(`'${tabName}'`) || onclickAttr.includes(`"${tabName}"`)) {
            btn.classList.add('active');
        }
    });
    
    // Update tab panes
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    
    const targetPane = document.getElementById(`${tabName}-tab`);
    if (targetPane) {
        targetPane.classList.add('active');
    }
    
    // Load tab content if needed
    if (tabName === 'eda') {
        const edaContent = document.getElementById('edaContent');
        if (!edaContent || edaContent.children.length === 0) {
            loadEDA();
        }
    } else if (tabName === 'efa') {
        // EFA will load when user clicks run
    } else if (tabName === 'insights') {
        loadInsights();
    }
}

// Navigation setup
function setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
}

// Update active navigation on scroll
function updateActiveNav() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Export data for other modules
window.getCurrentData = () => currentData;
window.getColumnNames = () => columnNames;

