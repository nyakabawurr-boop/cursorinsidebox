// ============================================
// EDA (Exploratory Data Analysis) Module
// ============================================

function loadEDA() {
    if (!window.getCurrentData || !window.getCurrentData()) {
        return;
    }
    
    const data = window.getCurrentData();
    const columns = window.getColumnNames();
    
    if (!data || data.length === 0) {
        console.error('No data available for EDA');
        return;
    }
    
    if (!columns || columns.length === 0) {
        console.error('No columns available for EDA');
        return;
    }
    
    // Load data quality
    loadDataQuality(data, columns);
    
    // Load statistics
    loadStatistics(data, columns);
    
    // Load distributions
    loadDistributions(data, columns);
    
    // Load correlations
    loadCorrelations(data, columns);
    
    // Load outliers
    loadOutliers(data, columns);
}

// Load data quality section
function loadDataQuality(data, columns) {
    const container = document.getElementById('dataQuality');
    
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns) || data.length === 0 || columns.length === 0) {
        container.innerHTML = '<p>No data available for quality analysis.</p>';
        return;
    }
    
    const missingCount = countMissingValues(data, columns);
    const totalCells = data.length * columns.length;
    const missingPercent = ((missingCount / totalCells) * 100).toFixed(2);
    
    const dataTypes = getDataTypes(data, columns);
    
    let html = `
        <div class="info-box">
            <h5><i class="fas fa-info-circle"></i> Missing Values Summary</h5>
            <p><strong>${missingCount}</strong> missing values (${missingPercent}% of total data)</p>
        </div>
        <div class="info-box">
            <h5><i class="fas fa-list"></i> Column Types</h5>
            <p><strong>${dataTypes.numeric.length}</strong> numeric columns, <strong>${dataTypes.categorical.length}</strong> categorical columns</p>
        </div>
    `;
    
    // Show missing values per column
    const missingPerColumn = getMissingPerColumn(data, columns);
    const columnsWithMissing = Object.entries(missingPerColumn)
        .filter(([col, count]) => count > 0)
        .sort((a, b) => b[1] - a[1]);
    
    if (columnsWithMissing.length > 0) {
        html += '<div class="chart-container"><h5>Missing Values by Column</h5>';
        html += '<div id="missingValuesChart"></div></div>';
        
        container.innerHTML = html;
        
        // Create bar chart for missing values
        const trace = {
            x: columnsWithMissing.map(([col]) => col),
            y: columnsWithMissing.map(([, count]) => count),
            type: 'bar',
            marker: { color: '#dc3545' }
        };
        
        const layout = {
            title: 'Missing Values Count by Column',
            xaxis: { title: 'Column Name' },
            yaxis: { title: 'Missing Count' },
            height: 400
        };
        
        Plotly.newPlot('missingValuesChart', [trace], layout);
    } else {
        html += '<div class="success-box"><p><i class="fas fa-check-circle"></i> No missing values found!</p></div>';
        container.innerHTML = html;
    }
}

// Load statistics summary
function loadStatistics(data, columns) {
    const container = document.getElementById('statistics');
    
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        container.innerHTML = '<p>No data available for statistics.</p>';
        return;
    }
    
    const dataTypes = getDataTypes(data, columns);
    const numericCols = dataTypes.numeric;
    
    if (numericCols.length === 0) {
        container.innerHTML = '<p>No numeric columns found for statistical analysis.</p>';
        return;
    }
    
    let html = '<div class="statistics-table-container"><table class="statistics-table"><thead><tr>';
    html += '<th>Variable</th><th>Mean</th><th>Median</th><th>Std Dev</th><th>Min</th><th>Max</th><th>Count</th>';
    html += '</tr></thead><tbody>';
    
    numericCols.forEach(col => {
        const values = getNumericValues(data, col);
        if (values.length > 0) {
            const stats = calculateDetailedStats(values);
            html += `<tr>
                <td><strong>${col}</strong></td>
                <td>${stats.mean.toFixed(2)}</td>
                <td>${stats.median.toFixed(2)}</td>
                <td>${stats.std.toFixed(2)}</td>
                <td>${stats.min.toFixed(2)}</td>
                <td>${stats.max.toFixed(2)}</td>
                <td>${stats.count}</td>
            </tr>`;
        }
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// Calculate detailed statistics
function calculateDetailedStats(values) {
    if (values.length === 0) {
        return { mean: 0, median: 0, std: 0, min: 0, max: 0, count: 0 };
    }
    
    const sorted = [...values].sort((a, b) => a - b);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const std = Math.sqrt(variance);
    const median = sorted.length % 2 === 0
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[Math.floor(sorted.length / 2)];
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    
    return { mean, median, std, min, max, count: values.length };
}

// Load distributions
function loadDistributions(data, columns) {
    const container = document.getElementById('distributions');
    
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        container.innerHTML = '<p>No data available for distribution analysis.</p>';
        return;
    }
    
    const dataTypes = getDataTypes(data, columns);
    const numericCols = dataTypes.numeric.slice(0, 6); // Limit to 6 columns
    
    if (numericCols.length === 0) {
        container.innerHTML = '<p>No numeric columns found for distribution analysis.</p>';
        return;
    }
    
    let html = '<div class="chart-container"><h5>Distribution of Numeric Variables</h5>';
    html += '<div id="distributionsChart"></div></div>';
    container.innerHTML = html;
    
    // Create histograms for numeric columns
    const traces = numericCols.map(col => {
        const values = getNumericValues(data, col);
        return {
            x: values,
            type: 'histogram',
            name: col,
            opacity: 0.7
        };
    });
    
    const layout = {
        title: 'Distribution of Numeric Variables',
        barmode: 'overlay',
        height: 500,
        xaxis: { title: 'Value' },
        yaxis: { title: 'Frequency' }
    };
    
    Plotly.newPlot('distributionsChart', traces, layout);
}

// Load correlations
function loadCorrelations(data, columns) {
    const container = document.getElementById('correlations');
    
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        container.innerHTML = '<p>No data available for correlation analysis.</p>';
        return;
    }
    
    const dataTypes = getDataTypes(data, columns);
    const numericCols = dataTypes.numeric;
    
    if (numericCols.length < 2) {
        container.innerHTML = '<p>Need at least 2 numeric columns for correlation analysis.</p>';
        return;
    }
    
    // Calculate correlation matrix
    const correlationMatrix = calculateCorrelationMatrix(data, numericCols);
    
    let html = '<div class="chart-container"><h5>Correlation Heatmap</h5>';
    html += '<div id="correlationChart"></div></div>';
    container.innerHTML = html;
    
    // Create heatmap
    const trace = {
        z: correlationMatrix.values,
        x: correlationMatrix.labels,
        y: correlationMatrix.labels,
        type: 'heatmap',
        colorscale: 'RdBu',
        zmid: 0
    };
    
    const layout = {
        title: 'Correlation Matrix',
        height: 500,
        width: 600
    };
    
    Plotly.newPlot('correlationChart', [trace], layout);
}

// Load outliers
function loadOutliers(data, columns) {
    const container = document.getElementById('outliers');
    
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        container.innerHTML = '<p>No data available for outlier analysis.</p>';
        return;
    }
    
    const dataTypes = getDataTypes(data, columns);
    const numericCols = dataTypes.numeric.slice(0, 5); // Limit to 5 columns
    
    if (numericCols.length === 0) {
        container.innerHTML = '<p>No numeric columns found for outlier analysis.</p>';
        return;
    }
    
    let html = '<div class="chart-container"><h5>Outlier Detection (Box Plots)</h5>';
    html += '<div id="outliersChart"></div></div>';
    container.innerHTML = html;
    
    // Create box plots
    const traces = numericCols.map(col => {
        const values = getNumericValues(data, col);
        return {
            y: values,
            type: 'box',
            name: col
        };
    });
    
    const layout = {
        title: 'Outlier Detection - Box Plots',
        height: 500,
        yaxis: { title: 'Value' }
    };
    
    Plotly.newPlot('outliersChart', traces, layout);
}

// Helper Functions

function countMissingValues(data, columns) {
    let count = 0;
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        return count;
    }
    data.forEach(row => {
        if (!row) return;
        columns.forEach(col => {
            const value = row[col];
            if (value === null || value === undefined || value === '' || value === 'NaN') {
                count++;
            }
        });
    });
    return count;
}

function getMissingPerColumn(data, columns) {
    const missing = {};
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        return missing;
    }
    columns.forEach(col => {
        let count = 0;
        data.forEach(row => {
            if (!row) return;
            const value = row[col];
            if (value === null || value === undefined || value === '' || value === 'NaN') {
                count++;
            }
        });
        missing[col] = count;
    });
    return missing;
}

function getDataTypes(data, columns) {
    const numeric = [];
    const categorical = [];
    
    if (!data || !columns || !Array.isArray(data) || !Array.isArray(columns)) {
        return { numeric, categorical };
    }
    
    columns.forEach(col => {
        const sample = data.find(row => row && row[col] !== null && row[col] !== undefined && row[col] !== '');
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

function getNumericValues(data, column) {
    if (!data || !Array.isArray(data) || !column) {
        return [];
    }
    return data
        .filter(row => row && row[column] !== undefined && row[column] !== null)
        .map(row => parseFloat(row[column]))
        .filter(val => !isNaN(val));
}

function calculateCorrelationMatrix(data, columns) {
    const n = columns.length;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));
    
    // Calculate means
    const means = columns.map(col => {
        const values = getNumericValues(data, col);
        return values.reduce((a, b) => a + b, 0) / values.length;
    });
    
    // Calculate correlation for each pair
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) {
                matrix[i][j] = 1.0;
            } else {
                const col1Values = getNumericValues(data, columns[i]);
                const col2Values = getNumericValues(data, columns[j]);
                
                // Calculate correlation coefficient
                const correlation = calculateCorrelation(col1Values, col2Values, means[i], means[j]);
                matrix[i][j] = correlation;
                matrix[j][i] = correlation;
            }
        }
    }
    
    return {
        values: matrix,
        labels: columns
    };
}

function calculateCorrelation(x, y, meanX, meanY) {
    if (x.length !== y.length) return 0;
    
    let numerator = 0;
    let sumSqX = 0;
    let sumSqY = 0;
    
    for (let i = 0; i < x.length; i++) {
        const diffX = x[i] - meanX;
        const diffY = y[i] - meanY;
        numerator += diffX * diffY;
        sumSqX += diffX * diffX;
        sumSqY += diffY * diffY;
    }
    
    const denominator = Math.sqrt(sumSqX * sumSqY);
    return denominator === 0 ? 0 : numerator / denominator;
}

