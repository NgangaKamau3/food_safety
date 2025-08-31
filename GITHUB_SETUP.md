# GitHub Setup Instructions

To push your local repository to GitHub, follow these steps:

1. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Name your repository (e.g., "kenya-food-redistribution")
   - Do not initialize the repository with README, .gitignore, or license
   - Click "Create repository"

2. Connect your local repository to the GitHub repository:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/kenya-food-redistribution.git
   git branch -M main
   git push -u origin main
   ```

3. Verify the connection:
   ```bash
   git remote -v
   ```

4. Your code is now on GitHub!

## Additional Git Commands

### Create a new branch
```bash
git checkout -b feature/new-feature
```

### Switch branches
```bash
git checkout main
```

### Pull latest changes
```bash
git pull origin main
```

### Push changes to your branch
```bash
git push origin feature/new-feature
```
