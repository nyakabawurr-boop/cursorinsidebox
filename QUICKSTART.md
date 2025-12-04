# Quick Start Guide

Get started with DataInsight AI in minutes!

## For Users

### 1. Open the Application

- If deployed: Visit your GitHub Pages URL
- If local: Open `index.html` in your web browser

### 2. Upload Your Data

1. Click "Upload Your Dataset" or drag and drop your file
2. Supported formats: CSV (.csv) or Excel (.xlsx, .xls)
3. Wait a few seconds for processing

### 3. Explore Results

Navigate through the tabs:

- **Overview**: Quick summary of your dataset
- **EDA Analysis**: Detailed exploratory analysis
  - Data Quality: Missing values and data types
  - Distributions: Histograms of numeric variables
  - Correlations: Heatmap of variable relationships
  - Outliers: Box plots for outlier detection
- **Factor Analysis**: Extract latent factors
  - Set number of factors
  - View factor loadings
  - Understand variance explained
- **AI Insights**: Plain-language findings and recommendations

## For Developers

### Project Structure

```
data-insight-ai/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling
├── js/
│   ├── app.js          # Core application logic
│   ├── eda.js          # EDA analysis functions
│   ├── efa.js          # Factor analysis functions
│   └── insights.js     # AI insights generation
├── sample_data.csv     # Sample dataset for testing
├── README.md           # Project documentation
├── DEPLOYMENT.md       # Deployment instructions
└── QUICKSTART.md       # This file
```

### Key Functions

#### File Processing
- `handleFile(file)`: Processes uploaded files
- `parseCSV(file)`: Parses CSV files using Papa Parse
- `parseExcel(file)`: Parses Excel files using SheetJS

#### Analysis Modules
- `loadEDA()`: Generates exploratory data analysis
- `runEFA()`: Performs factor analysis
- `loadInsights()`: Generates AI-powered insights

### Customization

#### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #003478;
    --secondary-color: #FFD100;
    --accent-color: #0066CC;
}
```

#### Add New Visualizations
Extend `js/eda.js` with new chart functions using Plotly.js

#### Modify Insights
Edit `js/insights.js` to customize AI-generated recommendations

## Testing

### Test with Sample Data

1. Use the included `sample_data.csv`
2. Upload it to the application
3. Verify all tabs work correctly
4. Check that visualizations render properly

### Browser Compatibility

Tested and works on:
- Chrome (recommended)
- Firefox
- Edge
- Safari

## Troubleshooting

### File Won't Upload
- Check file format (CSV or Excel only)
- Ensure file is not corrupted
- Try a smaller file first

### Charts Not Showing
- Check browser console for errors
- Ensure internet connection (for CDN libraries)
- Try refreshing the page

### Analysis Takes Too Long
- Large files (>10MB) may take longer
- Consider sampling your data first
- Check browser console for errors

## Next Steps

1. **Deploy**: Follow `DEPLOYMENT.md` to put your app online
2. **Customize**: Modify colors, add features, extend functionality
3. **Share**: Share your GitHub Pages URL with others!

## Support

For issues or questions:
1. Check browser console for errors
2. Review the code comments
3. Open an issue on GitHub

---

**Happy Analyzing!** 📊✨

