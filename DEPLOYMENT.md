# Deployment Guide - GitHub Pages

This guide will help you deploy the DataInsight AI application to GitHub Pages.

## Prerequisites

- A GitHub account
- Git installed on your computer
- The project files ready to push

## Step-by-Step Deployment

### 1. Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., `data-insight-ai`)
5. Make it **Public** (required for free GitHub Pages)
6. **Do NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### 2. Initialize Git and Push Your Code

Open your terminal/command prompt in the project directory and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: DataInsight AI application"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - Branch: `main` (or `master` if that's your default branch)
   - Folder: `/ (root)`
5. Click **Save**
6. Wait a few minutes for GitHub to build your site

### 4. Access Your Live Site

Your site will be available at:
```
https://YOUR_USERNAME.github.io/REPO_NAME/
```

For example, if your username is `royal` and repository is `data-insight-ai`:
```
https://royal.github.io/data-insight-ai/
```

## Updating Your Site

Whenever you make changes:

```bash
git add .
git commit -m "Description of your changes"
git push
```

GitHub Pages will automatically update your site (usually within 1-2 minutes).

## Custom Domain (Optional)

If you have a custom domain:

1. Create a file named `CNAME` in your repository root
2. Add your domain name (e.g., `datainsight.example.com`)
3. Configure DNS settings with your domain provider
4. See [GitHub Pages custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## Troubleshooting

### Site not loading
- Wait 5-10 minutes after first deployment
- Check that your repository is public
- Verify the branch and folder settings in Pages settings

### Changes not showing
- Clear your browser cache
- Wait a few minutes for GitHub to rebuild
- Check the Actions tab for build errors

### 404 errors
- Ensure `index.html` is in the root directory
- Check file paths are relative (not absolute)
- Verify all file names match exactly (case-sensitive)

## Testing Locally

Before deploying, test locally:

1. Open `index.html` in a browser
2. Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (if you have http-server installed)
   npx http-server
   ```
3. Visit `http://localhost:8000`

## Notes

- GitHub Pages serves static files only (HTML, CSS, JavaScript)
- All processing happens client-side (perfect for this app!)
- No backend server needed
- Free for public repositories

## Support

If you encounter issues:
1. Check GitHub Pages documentation
2. Review browser console for JavaScript errors
3. Verify all CDN links are accessible
4. Check that file paths are correct

