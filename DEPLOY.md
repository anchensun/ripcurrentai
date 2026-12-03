# Deploying `ripcurrentai.com` on GitHub Pages + Squarespace Domains

## 1. Create GitHub Repo & Push

1. Go to <https://github.com/new> (signed in as `anchensun`).
2. Create a **Public** repository named **`ripcurrentai`** (leave README / .gitignore / license unchecked so it starts empty).
3. Push this local repository:
   ```bash
   cd /Users/asun/Desktop/Research/Homepage
   git remote add origin https://github.com/anchensun/ripcurrentai.git
   git push -u origin main
   ```
   *(Or SSH: `git@github.com:anchensun/ripcurrentai.git`)*
4. In GitHub repo → **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → **Save**
   - **Custom domain**: confirm `ripcurrentai.com` (auto-loaded from `CNAME`)
   - Once DNS verifies (5–15 min), check **Enforce HTTPS**.

## 2. Update DNS in Squarespace Domains (KEEP GOOGLE WORKSPACE EMAIL!)

Log in via Google Admin Console → **MANAGE DOMAIN (via Squarespace)** → **Sign in with Google** (`asun@ripcurrentai.com`) → **DNS → DNS Settings**.

1. **DO NOT TOUCH** the **Google Workspace** preset (`MX: 1 smtp.google.com.`, `TXT: v=spf1 include:_spf.google.com ~all`).
2. **DELETE** the **Squarespace Website Defaults** preset (the 4 old Squarespace `A` records `198.185.159.144/145`, `198.49.23.144/145` and `www` → `ext-sq.squarespace.com`).
3. **ADD** the following **Custom Records**:

| Host | Type | Data |
| :--- | :---: | :--- |
| `@` | `A` | `185.199.108.153` |
| `@` | `A` | `185.199.109.153` |
| `@` | `A` | `185.199.110.153` |
| `@` | `A` | `185.199.111.153` |
| `www` | `CNAME` | `anchensun.github.io` |

*(Optional IPv6 `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.)*

## 3. Add Free `contact@ripcurrentai.com` Alias in Google Workspace

1. Open [Google Admin Console](https://admin.google.com) as `asun@ripcurrentai.com`.
2. Go to **Directory → Users → Anchen Sun (`asun@ripcurrentai.com`) → Add alternate emails**.
3. Add **`contact`** (`contact@ripcurrentai.com`) → **Save**.
4. Emails sent to `contact@ripcurrentai.com` now arrive directly in your `asun@ripcurrentai.com` inbox at $0 extra cost.
