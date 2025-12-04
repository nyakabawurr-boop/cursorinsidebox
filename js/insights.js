// ============================================
// AI Insights Module - Generates plain-language insights
// ============================================

function loadInsights() {
    if (!window.getCurrentData || !window.getCurrentData()) {
        return;
    }
    
    const data = window.getCurrentData();
    const columns = window.getColumnNames();
    
    if (!data || data.length === 0 || !columns || columns.length === 0) {
        return;
    }
    
    // Generate key findings
    generateKeyFindings(data, columns);
    
    // Generate data quality issues
    generateQualityIssues(data, columns);
    
    // Generate recommendations
    generateRecommendations(data, columns);
}

// Generate key findings
function generateKeyFindings(data, columns) {
    const container = document.getElementById('keyFindings');
    const findings = [];
    
    // Dataset size
    findings.push({
        icon: 'fas fa-database',
        text: `Your dataset contains <strong>${data.length.toLocaleString()}</strong> observations across <strong>${columns.length}</strong> variables.`
    });
    
    // Data types
    const dataTypes = getDataTypes(data, columns);
    findings.push({
        icon: 'fas fa-chart-bar',
        text: `The dataset has <strong>${dataTypes.numeric.length}</strong> numeric variables and <strong>${dataTypes.categorical.length}</strong> categorical variables.`
    });
    
    // Missing values
    const missingCount = countMissingValues(data, columns);
    const missingPercent = ((missingCount / (data.length * columns.length)) * 100).toFixed(2);
    if (missingCount > 0) {
        findings.push({
            icon: 'fas fa-exclamation-triangle',
            text: `Found <strong>${missingCount}</strong> missing values (${missingPercent}% of total data). This may require data cleaning.`
        });
    } else {
        findings.push({
            icon: 'fas fa-check-circle',
            text: `Excellent! No missing values detected in your dataset.`
        });
    }
    
    // Strong correlations
    if (dataTypes.numeric.length >= 2) {
        const strongCorrelations = findStrongCorrelations(data, dataTypes.numeric);
        if (strongCorrelations.length > 0) {
            const topCorr = strongCorrelations[0];
            findings.push({
                icon: 'fas fa-link',
                text: `Strong correlation found between <strong>${topCorr.var1}</strong> and <strong>${topCorr.var2}</strong> (r = ${topCorr.correlation.toFixed(3)}).`
            });
        }
    }
    
    // Display findings
    let html = '';
    findings.forEach(finding => {
        html += `
            <div class="insight-item">
                <i class="${finding.icon}"></i>
                <p>${finding.text}</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Generate data quality issues
function generateQualityIssues(data, columns) {
    const container = document.getElementById('qualityIssues');
    const issues = [];
    
    // Missing values
    const missingPerColumn = getMissingPerColumn(data, columns);
    const columnsWithMissing = Object.entries(missingPerColumn)
        .filter(([col, count]) => count > 0)
        .sort((a, b) => b[1] - a[1]);
    
    if (columnsWithMissing.length > 0) {
        const topIssue = columnsWithMissing[0];
        const percent = ((topIssue[1] / data.length) * 100).toFixed(1);
        issues.push({
            severity: percent > 20 ? 'high' : 'medium',
            text: `Column <strong>${topIssue[0]}</strong> has ${topIssue[1]} missing values (${percent}% of rows). Consider imputation or removal.`
        });
    }
    
    // Outliers
    const dataTypes = getDataTypes(data, columns);
    if (dataTypes.numeric.length > 0) {
        const outlierColumns = detectOutlierColumns(data, dataTypes.numeric);
        if (outlierColumns.length > 0) {
            issues.push({
                severity: 'medium',
                text: `Potential outliers detected in: <strong>${outlierColumns.slice(0, 3).join(', ')}</strong>. Review these values for data entry errors.`
            });
        }
    }
    
    // Low variance columns
    const lowVarianceCols = findLowVarianceColumns(data, dataTypes.numeric);
    if (lowVarianceCols.length > 0) {
        issues.push({
            severity: 'low',
            text: `Low variance detected in: <strong>${lowVarianceCols.slice(0, 3).join(', ')}</strong>. These columns may not be informative for analysis.`
        });
    }
    
    if (issues.length === 0) {
        container.innerHTML = `
            <div class="success-box">
                <p><i class="fas fa-check-circle"></i> No significant data quality issues detected. Your dataset looks good!</p>
            </div>
        `;
    } else {
        let html = '';
        issues.forEach(issue => {
            const icon = issue.severity === 'high' ? 'fas fa-exclamation-circle' : 
                       issue.severity === 'medium' ? 'fas fa-exclamation-triangle' : 'fas fa-info-circle';
            const color = issue.severity === 'high' ? 'var(--danger-color)' : 
                         issue.severity === 'medium' ? 'var(--warning-color)' : 'var(--info-color)';
            
            html += `
                <div class="insight-item" style="border-left: 4px solid ${color};">
                    <i class="${icon}" style="color: ${color};"></i>
                    <p>${issue.text}</p>
                </div>
            `;
        });
        container.innerHTML = html;
    }
}

// Generate recommendations
function generateRecommendations(data, columns) {
    const container = document.getElementById('recommendations');
    const recommendations = [];
    
    // Missing value recommendations
    const missingCount = countMissingValues(data, columns);
    if (missingCount > 0) {
        recommendations.push({
            icon: 'fas fa-tools',
            text: `Address missing values using appropriate imputation methods (mean/median for numeric, mode for categorical) or consider removing rows/columns with excessive missing data.`
        });
    }
    
    // EFA recommendations
    const dataTypes = getDataTypes(data, columns);
    if (dataTypes.numeric.length >= 3) {
        recommendations.push({
            icon: 'fas fa-cubes',
            text: `Your dataset has ${dataTypes.numeric.length} numeric variables - perfect for Exploratory Factor Analysis! Try extracting 2-4 factors to discover latent patterns.`
        });
    }
    
    // Correlation recommendations
    if (dataTypes.numeric.length >= 2) {
        const strongCorrelations = findStrongCorrelations(data, dataTypes.numeric);
        if (strongCorrelations.length > 0) {
            recommendations.push({
                icon: 'fas fa-link',
                text: `Strong correlations detected. Consider multicollinearity when building predictive models - you may want to remove highly correlated variables.`
            });
        }
    }
    
    // General recommendations
    recommendations.push({
        icon: 'fas fa-chart-line',
        text: `For predictive modeling, consider feature engineering: creating interaction terms, polynomial features, or domain-specific transformations.`
    });
    
    recommendations.push({
        icon: 'fas fa-balance-scale',
        text: `Check for class imbalance if performing classification. Use appropriate evaluation metrics (F1-score, AUC-ROC) instead of accuracy alone.`
    });
    
    let html = '';
    recommendations.forEach(rec => {
        html += `
            <div class="insight-item">
                <i class="${rec.icon}"></i>
                <p>${rec.text}</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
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

function findStrongCorrelations(data, numericCols) {
    const correlations = [];
    
    for (let i = 0; i < numericCols.length; i++) {
        for (let j = i + 1; j < numericCols.length; j++) {
            const col1 = numericCols[i];
            const col2 = numericCols[j];
            
            const values1 = getNumericValues(data, col1);
            const values2 = getNumericValues(data, col2);
            
            if (values1.length === values2.length && values1.length > 0) {
                const correlation = calculateCorrelation(values1, values2);
                if (Math.abs(correlation) > 0.5) {
                    correlations.push({
                        var1: col1,
                        var2: col2,
                        correlation: correlation
                    });
                }
            }
        }
    }
    
    return correlations.sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation));
}

function calculateCorrelation(x, y) {
    const n = x.length;
    const meanX = x.reduce((a, b) => a + b, 0) / n;
    const meanY = y.reduce((a, b) => a + b, 0) / n;
    
    let numerator = 0;
    let sumSqX = 0;
    let sumSqY = 0;
    
    for (let i = 0; i < n; i++) {
        const diffX = x[i] - meanX;
        const diffY = y[i] - meanY;
        numerator += diffX * diffY;
        sumSqX += diffX * diffX;
        sumSqY += diffY * diffY;
    }
    
    const denominator = Math.sqrt(sumSqX * sumSqY);
    return denominator === 0 ? 0 : numerator / denominator;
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

function detectOutlierColumns(data, numericCols) {
    const outlierCols = [];
    
    numericCols.forEach(col => {
        const values = getNumericValues(data, col);
        if (values.length === 0) return;
        
        values.sort((a, b) => a - b);
        const q1 = values[Math.floor(values.length * 0.25)];
        const q3 = values[Math.floor(values.length * 0.75)];
        const iqr = q3 - q1;
        const lowerBound = q1 - 1.5 * iqr;
        const upperBound = q3 + 1.5 * iqr;
        
        const outliers = values.filter(v => v < lowerBound || v > upperBound);
        if (outliers.length > values.length * 0.05) { // More than 5% outliers
            outlierCols.push(col);
        }
    });
    
    return outlierCols;
}

function findLowVarianceColumns(data, numericCols) {
    const lowVarianceCols = [];
    
    numericCols.forEach(col => {
        const values = getNumericValues(data, col);
        if (values.length === 0) return;
        
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const std = Math.sqrt(variance);
        const cv = mean !== 0 ? std / Math.abs(mean) : 0; // Coefficient of variation
        
        if (cv < 0.01) { // Very low variance
            lowVarianceCols.push(col);
        }
    });
    
    return lowVarianceCols;
}

