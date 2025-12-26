GitHub Pages: Real-time Instagram Feed (Popkaari)

GitHub Pages is static, so we can't safely call Instagram Graph API from the browser (it would expose your token).
Instead, we use GitHub Actions to fetch posts on a schedule and commit a JSON file that the website reads.

What you need (one-time):
1) Ensure @popkaari is a Business/Creator account and connected to a Facebook Page.
2) Create a Meta Developer App and generate:
   - Long-lived Instagram User Access Token
   - IG User ID

Then in your GitHub repo:
3) Go to Settings → Secrets and variables → Actions → New repository secret:
   - IG_ACCESS_TOKEN = <your long-lived token>
   - IG_USER_ID = <your IG user id>

4) Deploy your site on GitHub Pages (Settings → Pages)
   - Source: Deploy from a branch
   - Branch: main (or whichever contains index.html) / root

How it works:
- The website loads ./data/instagram.json and renders a responsive grid.
- GitHub Action .github/workflows/instagram-feed.yml runs every 30 minutes and updates data/instagram.json.

Testing:
- You can run it manually: Actions → Update Instagram Feed → Run workflow

Notes:
- Instagram Graph API requires Business/Creator + Page connection.
- If tokens expire, regenerate token and update GitHub Secret.
