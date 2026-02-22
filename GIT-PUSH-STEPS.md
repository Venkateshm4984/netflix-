# How to Push This Project to Git (GitHub)

Run these commands in your project folder. Replace `YOUR_GITHUB_URL` with your actual repo URL.

## 1. Open terminal in project folder
```powershell
cd "c:\Users\Venkatesh\OneDrive\ドキュメント\Desktop\netflix projext"
```

## 2. Initialize Git (first time only)
```powershell
git init
```

## 3. Add all files
```powershell
git add .
```

## 4. First commit
```powershell
git commit -m "Initial commit: Netflix movie app"
```

## 5. Add your GitHub repo as remote
Replace with YOUR repository URL from GitHub:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

## 6. Push to GitHub
```powershell
git branch -M main
git push -u origin main
```

If GitHub asks for login, use a **Personal Access Token** (not your password):
- GitHub → Settings → Developer settings → Personal access tokens → Generate new token
- Use the token as the password when prompted

---

## Later: push changes after editing code
```powershell
git add .
git commit -m "Describe your changes"
git push
```
