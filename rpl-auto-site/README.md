# My RPL Club: automatic updates
1. Create a new GitHub repository (branch `main`) and upload these files, keeping the folders (including the hidden `.github`).
2. Settings > Secrets and variables > Actions > New repository secret: name `THESTATS_API_KEY`, value = your key.
3. Settings > Pages > Source: **GitHub Actions**.
4. Actions tab > "Update and publish site" > Run workflow. The log shows how many matches were fetched and any unknown team names.

Updates run every 3 hours. For older results, add `SINCE: "2024-07-01"` under `env:` in the workflow (depends on your plan).
News is still the fixed 4 December snapshot. The table is calculated from match results with simplified tie-breaks.
Check that you have the right to publish the stadium photo and add its credit.
GitHub may pause schedules in public repositories after 60 days without repository activity.
