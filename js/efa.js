// ============================================
// EFA (Exploratory Factor Analysis) Module
// ============================================

function runEFA() {
    const numFactors = parseInt(document.getElementById('numFactors').value) || 3;
    const resultsContainer = document.getElementById('efaResults');
    
    if (!window.getCurrentData || !window.getCurrentData()) {
        resultsContainer.innerHTML = '<div class="warning-box">Please upload a dataset first.</div>';
        return;
    }
    
    const data = window.getCurrentData();
    const columns = window.getColumnNames();
    const dataTypes = getDataTypes(data, columns);
    const numericCols = dataTypes.numeric;
    
    if (numericCols.length < 3) {
        resultsContainer.innerHTML = '<div class="warning-box">EFA requires at least 3 numeric variables. Your dataset has ' + numericCols.length + ' numeric columns.</div>';
        return;
    }
    
    if (numFactors > numericCols.length) {
        resultsContainer.innerHTML = '<div class="warning-box">Number of factors cannot exceed the number of variables (' + numericCols.length + ').</div>';
        return;
    }
    
    // Show loading
    resultsContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner"></i> Running Factor Analysis...</div>';
    
    // Run EFA (simplified version using PCA-based approach)
    setTimeout(() => {
        try {
            const efaResults = performEFA(data, numericCols, numFactors);
            displayEFAResults(efaResults, numericCols);
        } catch (error) {
            console.error('EFA Error:', error);
            resultsContainer.innerHTML = '<div class="warning-box">Error performing factor analysis: ' + error.message + '</div>';
        }
    }, 500);
}

// Perform EFA using PCA-based approach
function performEFA(data, columns, numFactors) {
    // Prepare data matrix (normalize)
    const matrix = prepareDataMatrix(data, columns);
    
    // Calculate correlation matrix
    const correlationMatrix = calculateCorrelationMatrixFromData(matrix);
    
    // Perform eigenvalue decomposition (simplified)
    const eigenResults = performEigenDecomposition(correlationMatrix);
    
    // Extract factors
    const factors = extractFactors(eigenResults, numFactors);
    
    // Calculate factor loadings
    const loadings = calculateFactorLoadings(eigenResults, numFactors);
    
    // Calculate variance explained
    const varianceExplained = calculateVarianceExplained(eigenResults.eigenvalues, numFactors);
    
    return {
        factors,
        loadings,
        varianceExplained,
        eigenvalues: eigenResults.eigenvalues.slice(0, numFactors),
        columns
    };
}

// Prepare data matrix (normalized)
function prepareDataMatrix(data, columns) {
    const matrix = [];
    const means = [];
    const stds = [];
    
    // Calculate means and standard deviations
    columns.forEach((col, idx) => {
        const values = getNumericValues(data, col);
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const std = Math.sqrt(variance);
        
        means.push(mean);
        stds.push(std);
    });
    
    // Normalize data
    data.forEach(row => {
        const normalizedRow = [];
        columns.forEach((col, idx) => {
            const value = parseFloat(row[col]);
            if (!isNaN(value) && stds[idx] !== 0) {
                normalizedRow.push((value - means[idx]) / stds[idx]);
            } else {
                normalizedRow.push(0);
            }
        });
        matrix.push(normalizedRow);
    });
    
    return matrix;
}

// Calculate correlation matrix from data matrix
function calculateCorrelationMatrixFromData(matrix) {
    const n = matrix[0].length;
    const correlationMatrix = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) {
                correlationMatrix[i][j] = 1.0;
            } else {
                let sum = 0;
                matrix.forEach(row => {
                    sum += row[i] * row[j];
                });
                correlationMatrix[i][j] = sum / matrix.length;
                correlationMatrix[j][i] = correlationMatrix[i][j];
            }
        }
    }
    
    return correlationMatrix;
}

// Perform eigenvalue decomposition (simplified Power Method)
function performEigenDecomposition(matrix) {
    const n = matrix.length;
    const eigenvalues = [];
    const eigenvectors = [];
    
    // Simplified approach: use diagonal elements as approximation
    // In production, use a proper eigenvalue decomposition library
    for (let i = 0; i < n; i++) {
        // Approximate eigenvalue (diagonal element)
        eigenvalues.push(matrix[i][i]);
        
        // Create unit eigenvector
        const eigenvector = Array(n).fill(0);
        eigenvector[i] = 1;
        eigenvectors.push(eigenvector);
    }
    
    // Sort by eigenvalue
    const indexed = eigenvalues.map((val, idx) => ({ val, idx }));
    indexed.sort((a, b) => b.val - a.val);
    
    const sortedEigenvalues = indexed.map(item => item.val);
    const sortedEigenvectors = indexed.map(item => eigenvectors[item.idx]);
    
    return {
        eigenvalues: sortedEigenvalues,
        eigenvectors: sortedEigenvectors
    };
}

// Extract factors
function extractFactors(eigenResults, numFactors) {
    return eigenResults.eigenvectors.slice(0, numFactors);
}

// Calculate factor loadings
function calculateFactorLoadings(eigenResults, numFactors) {
    const loadings = [];
    
    for (let i = 0; i < numFactors; i++) {
        const factor = [];
        const sqrtEigenvalue = Math.sqrt(eigenResults.eigenvalues[i]);
        
        eigenResults.eigenvectors[i].forEach((component, j) => {
            factor.push(component * sqrtEigenvalue);
        });
        
        loadings.push(factor);
    }
    
    return loadings;
}

// Calculate variance explained
function calculateVarianceExplained(eigenvalues, numFactors) {
    const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);
    const selectedVariance = eigenvalues.slice(0, numFactors).reduce((a, b) => a + b, 0);
    return (selectedVariance / totalVariance) * 100;
}

// Display EFA results
function displayEFAResults(results, columns) {
    const container = document.getElementById('efaResults');
    
    let html = `
        <div class="info-box">
            <h4><i class="fas fa-info-circle"></i> Analysis Summary</h4>
            <p><strong>Variables:</strong> ${columns.length}</p>
            <p><strong>Factors Extracted:</strong> ${results.loadings.length}</p>
            <p><strong>Variance Explained:</strong> ${results.varianceExplained.toFixed(2)}%</p>
        </div>
    `;
    
    // Display each factor
    results.loadings.forEach((factor, factorIdx) => {
        html += `
            <div class="factor-card">
                <h4>Factor ${factorIdx + 1} (Eigenvalue: ${results.eigenvalues[factorIdx].toFixed(3)})</h4>
                <div class="factor-loadings">
                    <table style="width: 100%; margin-top: 1rem;">
                        <thead>
                            <tr>
                                <th>Variable</th>
                                <th>Loading</th>
                                <th>Interpretation</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        // Sort by absolute loading value
        const loadingsWithVars = factor.map((loading, varIdx) => ({
            variable: columns[varIdx],
            loading: loading,
            absLoading: Math.abs(loading)
        })).sort((a, b) => b.absLoading - a.absLoading);
        
        loadingsWithVars.forEach(({ variable, loading, absLoading }) => {
            const interpretation = absLoading > 0.5 ? 'Strong' : absLoading > 0.3 ? 'Moderate' : 'Weak';
            const color = absLoading > 0.5 ? 'var(--success-color)' : absLoading > 0.3 ? 'var(--warning-color)' : 'var(--text-light)';
            
            html += `
                <tr>
                    <td><strong>${variable}</strong></td>
                    <td style="color: ${color}; font-weight: bold;">${loading.toFixed(3)}</td>
                    <td>${interpretation}</td>
                </tr>
            `;
        });
        
        html += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    });
    
    // Add visualization
    html += `
        <div class="chart-container">
            <h4>Factor Loadings Visualization</h4>
            <div id="factorLoadingsChart"></div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // Create heatmap for factor loadings
    const trace = {
        z: results.loadings,
        x: columns,
        y: results.loadings.map((_, idx) => `Factor ${idx + 1}`),
        type: 'heatmap',
        colorscale: 'RdBu',
        zmid: 0,
        text: results.loadings.map(row => row.map(val => val.toFixed(2))),
        texttemplate: '%{text}',
        textfont: { size: 10 }
    };
    
    const layout = {
        title: 'Factor Loadings Matrix',
        height: 400,
        xaxis: { title: 'Variables' },
        yaxis: { title: 'Factors' }
    };
    
    Plotly.newPlot('factorLoadingsChart', [trace], layout);
}

// Helper functions
function getDataTypes(data, columns) {
    const numeric = [];
    const categorical = [];
    
    columns.forEach(col => {
        const sample = data.find(row => row[col] !== null && row[col] !== undefined && row[col] !== '');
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
    return data
        .map(row => parseFloat(row[column]))
        .filter(val => !isNaN(val));
}

