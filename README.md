# DataInsight AI - Automated EDA & EFA Analysis

A modern, interactive web application that automatically generates comprehensive Exploratory Data Analysis (EDA) and Exploratory Factor Analysis (EFA) reports from uploaded datasets. Designed to democratize data insights for everyone, from beginners to experts.

## 🌟 Features

- **AI-Powered Analysis**: Smart agents guide users through every step with plain-language explanations
- **Comprehensive EDA**: Automatic generation of distributions, correlations, missing value analysis, and outlier detection
- **Factor Analysis**: Discover latent factors and hidden patterns with automated EFA
- **Democratized Insights**: Accessible to users of all technical backgrounds (7 to 70 years old)
- **Lightning Fast**: Get complete analysis reports in minutes, not hours
- **Privacy First**: All processing happens client-side - your data never leaves your device

## 🚀 Getting Started

### Live Demo

Visit the GitHub Pages deployment: [Your GitHub Pages URL]

### Local Development

1. Clone this repository:
```bash
git clone https://github.com/yourusername/data-insight-ai.git
cd data-insight-ai
```

2. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)

3. No build process required - it's a pure client-side application!

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for CDN libraries)
- CSV or Excel file to analyze

## 📁 Project Structure

```
data-insight-ai/
├── index.html          # Main application page
├── css/
│   └── styles.css      # Application styles
├── js/
│   ├── app.js          # Main application logic
│   ├── eda.js          # EDA analysis module
│   ├── efa.js          # Factor analysis module
│   └── insights.js     # AI insights generation
├── README.md           # This file
└── .gitignore          # Git ignore file
```

## 🎯 How It Works

1. **Upload Your Dataset**: Simply drag and drop your CSV or Excel file
2. **AI Agents Analyze**: Specialized agents examine your data:
   - Data Quality Agent: Checks for missing values and data issues
   - Pattern Discovery Agent: Identifies correlations and patterns
   - Factor Analysis Agent: Extracts latent factors
3. **Get Insights**: Receive comprehensive reports with visualizations and actionable recommendations

## 🔧 Technologies Used

- **HTML5/CSS3**: Modern, responsive design
- **JavaScript (ES6+)**: Client-side processing
- **Papa Parse**: CSV parsing
- **SheetJS (xlsx)**: Excel file parsing
- **Plotly.js**: Interactive data visualizations
- **Font Awesome**: Icons

## ⚠️ Technical Notes

### EFA Implementation

The Exploratory Factor Analysis uses a simplified PCA-based approach suitable for client-side processing. For production use with large datasets or complex factor structures, consider:

- Using a dedicated statistical library (e.g., factor-analyzer in Python)
- Implementing a backend service with proper EFA algorithms
- Using established statistical software (R, SPSS) for validation

The current implementation provides:
- Factor extraction using eigenvalue decomposition
- Factor loadings calculation
- Variance explained metrics
- Visual factor loading matrices

This is sufficient for educational purposes and small to medium datasets, but for rigorous statistical analysis, professional tools are recommended.

## 📊 Supported File Formats

- CSV (.csv)
- Excel (.xlsx, .xls)

## 🎨 Design Philosophy

This application is designed with accessibility in mind:

- **Clear Visual Hierarchy**: Easy to navigate for all users
- **Plain Language Explanations**: Technical concepts explained simply
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Large, Readable Text**: Accessible to users of all ages
- **Intuitive Interface**: No training required

## 🚀 Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select your branch (usually `main` or `master`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

## 📝 Usage Example

1. Open the application in your browser
2. Click "Upload Your Dataset" or drag and drop a file
3. Wait for the analysis to complete (usually seconds)
4. Explore the results:
   - **Overview**: Dataset summary and statistics
   - **EDA Analysis**: Distributions, correlations, outliers
   - **Factor Analysis**: Latent factors and loadings
   - **AI Insights**: Plain-language findings and recommendations

## 🎓 Educational Context

This project was developed as part of the **ISOM 839 Prescriptive Analytics** course at Suffolk University, Sawyer Business School. The goal is to make advanced data analysis techniques accessible to everyone, regardless of their statistical background.

## 🤝 Contributing

This is an educational project, but suggestions and improvements are welcome!

## 📄 License

This project is for educational purposes.

## 👤 Author

**Royal** - ISOM 839 Student
- Focus Areas: Transportation, Supply Chain, Logistics
- Background: Predictive and Prescriptive Analytics

## 🙏 Acknowledgments

- Professor Hasan Arslan for project guidance
- Suffolk University, Sawyer Business School
- Open-source libraries that made this possible

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Note**: This application processes data entirely in your browser. No data is sent to external servers, ensuring complete privacy and security.

