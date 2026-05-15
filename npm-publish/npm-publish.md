# npm-publish

Publish a Node.js project to npm. Use when the user wants to publish, deploy, or share a package on the npm registry.

## Prerequisites

- Node.js and npm installed
- An npm account (https://www.npmjs.com/signup)
- Logged in to npm on the current machine

## Step 1: Login to npm

### Option A: Web auth (recommended)
```bash
npm login --auth-type=web
```
Opens a browser for OAuth login. No OTP needed for login itself.

### Option B: CLI auth
```bash
npm login
```
Prompts for username, password, email, and OTP (if 2FA enabled).

### Verify login
```bash
npm whoami
```

## Step 2: Handle 2FA / Auth Token

If the account has 2FA enabled, `npm publish` will require an OTP every time.

**Solution**: Use a granular access token instead of session-based auth.

1. Go to https://www.npmjs.com/settings/~/tokens
2. Create a new **Granular Access Token** with:
   - Permissions: Read and write
   - Select the packages to publish (or allow all)
3. Set the token:
```bash
npm config set //registry.npmjs.org/:_authToken=<YOUR_TOKEN>
```
4. Verify:
```bash
npm whoami
```

## Step 3: Prepare the Project

### package.json essentials
```json
{
  "name": "@username/package-name",
  "version": "1.0.0",
  "description": "What this package does",
  "main": "index.js",
  "bin": {
    "command-name": "index.js"
  },
  "keywords": ["keyword1", "keyword2"],
  "author": "username",
  "license": "MIT"
}
```

### Rules
- **Scoped packages** (`@username/name`): must use `--access public` to publish publicly
- **Unscoped packages**: name must be unique across all of npm
- **bin field**: required for CLI tools — points to the entry file
- **Entry file**: must have a shebang line if it's a CLI: `#!/usr/bin/env node`

### .npmignore — exclude non-publishable files
```
node_modules/
.git/
*.log
.omc/
.claude/
.github/
.vscode/
```

Always check `npm pack --dry-run` to see what files will be included before publishing.

## Step 4: Publish

### Public scoped package
```bash
npm publish --access public
```

### Unscoped package
```bash
npm publish
```

### Pre-publish checks
```bash
# See what will be packaged
npm pack --dry-run

# Run tests if defined
npm test

# Check for name conflicts (unscoped)
npm view <package-name>
```

## Step 5: Verify

```bash
# Check the published package
npm view @username/package-name

# Test it via npx
npx @username/package-name
```

## Updating a Published Package

1. Bump version in `package.json`:
```bash
npm version patch   # 1.0.0 -> 1.0.1
npm version minor   # 1.0.0 -> 1.1.0
npm version major   # 1.0.0 -> 2.0.0
```
2. Publish again:
```bash
npm publish --access public
```

Note: You cannot republish the same version number. Always bump the version.

## Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| `E401 Unauthorized` | Not logged in | `npm login` or set auth token |
| `EOTP` | 2FA required | Use granular access token to skip OTP |
| `E400 Bad Request` | OTP format wrong | Token-based auth doesn't need `--otp` flag |
| `E403 Forbidden` | Package name taken or no permission | Use scoped name `@username/name` |
| `ENEEDAUTH` | Auth expired | Re-login or refresh token |

## Checklist

- [ ] Logged in (`npm whoami` succeeds)
- [ ] Auth token set (avoids 2FA OTP on every publish)
- [ ] `package.json` has: name, version, description, main/bin, license
- [ ] Scoped packages use `--access public`
- [ ] `.npmignore` excludes .omc, .claude, node_modules, .git
- [ ] `npm pack --dry-run` shows only intended files
- [ ] Version bumped if republishing an existing package
