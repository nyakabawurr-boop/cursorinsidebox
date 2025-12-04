// ============================================
// PDF Report Generation Module
// ============================================

function generatePDFReport() {
    if (!window.getCurrentData || !window.getCurrentData() || window.getCurrentData().length === 0) {
        alert('Please upload and analyze a dataset first.');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;
    const margin = 20;
    const lineHeight = 7;

    // Helper function to add new page if needed
    function checkNewPage(spaceNeeded = 10) {
        if (yPosition + spaceNeeded > pageHeight - margin) {
            doc.addPage();
            yPosition = 20;
            return true;
        }
        return false;
    }

    // Title
    doc.setFontSize(20);
    doc.setTextColor(0, 52, 120); // Primary color
    doc.text('DataInsight AI - Analysis Report', margin, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, margin, yPosition);
    yPosition += 15;

    // Dataset Overview
    doc.setFontSize(16);
    doc.setTextColor(0, 52, 120);
    doc.text('Dataset Overview', margin, yPosition);
    yPosition += 8;

    const data = window.getCurrentData();
    const columns = window.getColumnNames();
    const numRows = data.length;
    const numCols = columns.length;

    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Rows: ${numRows.toLocaleString()}`, margin, yPosition);
    yPosition += lineHeight;
    doc.text(`Total Columns: ${numCols}`, margin, yPosition);
    yPosition += lineHeight;

    // Data Types
    const dataTypes = getDataTypesForReport(data, columns);
    doc.text(`Numeric Columns: ${dataTypes.numeric.length}`, margin, yPosition);
    yPosition += lineHeight;
    doc.text(`Categorical Columns: ${dataTypes.categorical.length}`, margin, yPosition);
    yPosition += 10;

    // Missing Values
    const missingCount = countMissingValuesForReport(data, columns);
    const missingPercent = ((missingCount / (numRows * numCols)) * 100).toFixed(2);
    doc.text(`Missing Values: ${missingCount} (${missingPercent}%)`, margin, yPosition);
    yPosition += 10;

    checkNewPage(20);

    // Statistics Summary
    doc.setFontSize(16);
    doc.setTextColor(0, 52, 120);
    doc.text('Statistical Summary', margin, yPosition);
    yPosition += 8;

    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);

    if (dataTypes.numeric.length > 0) {
        doc.setFont('helvetica', 'bold');
        doc.text('Numeric Variables:', margin, yPosition);
        yPosition += lineHeight;
        doc.setFont('helvetica', 'normal');

        dataTypes.numeric.slice(0, 10).forEach(col => {
            checkNewPage(15);
            const stats = calculateStats(data, col);
            doc.text(`${col}:`, margin, yPosition);
            doc.text(`Mean: ${stats.mean.toFixed(2)}, Std: ${stats.std.toFixed(2)}, Min: ${stats.min}, Max: ${stats.max}`, margin + 5, yPosition);
            yPosition += lineHeight;
        });
        yPosition += 5;
    }

    checkNewPage(20);

    // Key Insights
    doc.setFontSize(16);
    doc.setTextColor(0, 52, 120);
    doc.text('Key Insights', margin, yPosition);
    yPosition += 8;

    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);

    // Add insights
    const insights = generateReportInsights(data, columns);
    insights.forEach(insight => {
        checkNewPage(10);
        doc.text(`• ${insight}`, margin, yPosition, { maxWidth: pageWidth - 2 * margin });
        yPosition += lineHeight + 2;
    });

    yPosition += 10;
    checkNewPage(20);

    // Factor Analysis Summary (if available)
    const efaResults = window.getEFAResults ? window.getEFAResults() : null;
    if (efaResults) {
        doc.setFontSize(16);
        doc.setTextColor(0, 52, 120);
        doc.text('Factor Analysis Summary', margin, yPosition);
        yPosition += 8;

        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text(`Number of Factors: ${efaResults.factors}`, margin, yPosition);
        yPosition += lineHeight;
        doc.text(`Variance Explained: ${efaResults.varianceExplained.toFixed(2)}%`, margin, yPosition);
        yPosition += 10;
    }

    // Footer
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
            `Page ${i} of ${totalPages} - DataInsight AI`,
            pageWidth / 2,
            pageHeight - 10,
            { align: 'center' }
        );
    }

    // Save PDF
    const fileName = `DataInsight_Report_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
}

// Helper functions for report
function getDataTypesForReport(data, columns) {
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

function countMissingValuesForReport(data, columns) {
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

function calculateStats(data, column) {
    const values = data
        .filter(row => row && row[column] !== undefined && row[column] !== null)
        .map(row => parseFloat(row[column]))
        .filter(val => !isNaN(val));

    if (values.length === 0) {
        return { mean: 0, std: 0, min: 0, max: 0 };
    }

    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const std = Math.sqrt(variance);
    const min = Math.min(...values);
    const max = Math.max(...values);

    return { mean, std, min, max };
}

function generateReportInsights(data, columns) {
    const insights = [];
    const dataTypes = getDataTypesForReport(data, columns);
    const missingCount = countMissingValuesForReport(data, columns);
    const totalCells = data.length * columns.length;
    const missingPercent = (missingCount / totalCells) * 100;

    insights.push(`Dataset contains ${data.length.toLocaleString()} observations across ${columns.length} variables.`);
    
    if (dataTypes.numeric.length > 0) {
        insights.push(`${dataTypes.numeric.length} numeric variables identified, suitable for statistical analysis.`);
    }
    
    if (missingCount > 0) {
        insights.push(`${missingCount} missing values detected (${missingPercent.toFixed(2)}% of data). Consider data imputation.`);
    } else {
        insights.push(`No missing values detected - excellent data quality!`);
    }

    if (dataTypes.numeric.length >= 3) {
        insights.push(`Dataset is suitable for Exploratory Factor Analysis with ${dataTypes.numeric.length} numeric variables.`);
    }

    return insights;
}

