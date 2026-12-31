#!/bin/sh
# Publish only the website snapshot, never GitLab's private commit history.
set -eu
umask 077

remote=https://github.com/WARRAICH-11/PORTFOLIO.git
if [ -z "${PORTFOLIO_GITHUB_TOKEN:-}" ]; then
  echo "GitHub sync paused. Set PORTFOLIO_GITHUB_TOKEN in GitLab CI/CD variables and run a main pipeline." >&2
  exit 78
fi
test -s dist/index.html
test "$(cat dist/CNAME)" = 'warraich-11.is-a.dev'

# A queued pipeline must never publish an older revision over a newer one.
check_latest() {
  tip=$(git ls-remote --exit-code origin refs/heads/main)
  if [ "${tip%%[[:space:]]*}" != "$CI_COMMIT_SHA" ]; then
    echo "GitLab main has moved. Skipping this outdated build."
    exit 0
  fi
}
check_latest

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export GIT_INDEX_FILE="$tmp/index" GIT_TERMINAL_PROMPT=0
# Only the two local, shallow fetch refs may be replaced. Pushes are fast-forward only.
git fetch --no-tags --depth=1 "$remote" \
  +refs/heads/main:refs/portfolio/source +refs/heads/gh-pages:refs/portfolio/pages

# Explicit public paths keep private root files and GitLab-only notes out of GitHub.
git read-tree --empty
git ls-tree -r -z "$CI_COMMIT_SHA" -- .gitignore .gitlab-ci.yml README.md index.html \
  package.json package-lock.json tsconfig.json tailwind.config.ts vite.config.ts \
  scripts/sync-github.sh src public > "$tmp/files"
git update-index -z --index-info < "$tmp/files"
source_tree=$(git write-tree)

# Replace the entire published tree so renamed or removed files disappear.
git read-tree --empty
touch dist/.nojekyll
git_dir=$(git rev-parse --absolute-git-dir)
git -C dist --git-dir="$git_dir" --work-tree="$PWD/dist" add -A -f -- .
pages_tree=$(git write-tree)
for tree in "$source_tree" "$pages_tree"; do
  git ls-tree -r --name-only "$tree" > "$tmp/names"
  if grep -Eiq '(^|/)(\.env($|\.)|\.npmrc$|\.netrc$|id_rsa$|id_ed25519$)|\.(pem|key|p12|pfx)$' "$tmp/names"; then
    echo "Refusing to publish a potential credential file." >&2
    exit 1
  fi
done

# Parent each commit on its existing GitHub branch. Retries are idempotent.
snapshot() {
  ref=$1
  tree=$2
  label=$3
  if [ "$(git rev-parse "$ref^{tree}")" = "$tree" ]; then
    git rev-parse "$ref"
  else
    git -c user.name="Portfolio sync" -c user.email="noreply@users.noreply.github.com" \
      commit-tree "$tree" -p "$ref" -m "$label from GitLab $CI_COMMIT_SHORT_SHA"
  fi
}
source_commit=$(snapshot refs/portfolio/source "$source_tree" "Sync portfolio")
pages_commit=$(snapshot refs/portfolio/pages "$pages_tree" "Publish portfolio")
if [ "$source_commit" = "$(git rev-parse refs/portfolio/source)" ] &&
   [ "$pages_commit" = "$(git rev-parse refs/portfolio/pages)" ]; then
  echo "GitHub source and Pages are already current."
  exit 0
fi

# Read the protected variable only when Git asks for the HTTPS password.
# No credential is written to a remote URL, a Git config, or the helper file.
cat > "$tmp/askpass" <<'ASKPASS'
#!/bin/sh
case "$1" in
  "Username for 'https://github.com'"*) echo x-access-token ;;
  "Password for 'https://x-access-token@github.com'"*) printf '%s\n' "$PORTFOLIO_GITHUB_TOKEN" ;;
  *) exit 1 ;;
esac
ASKPASS
chmod 700 "$tmp/askpass"
check_latest
GIT_ASKPASS="$tmp/askpass" git -c credential.helper= -c credential.useHttpPath=false \
  push --atomic "$remote" "$source_commit:refs/heads/main" "$pages_commit:refs/heads/gh-pages"
echo "GitHub main $source_commit and gh-pages $pages_commit match GitLab $CI_COMMIT_SHORT_SHA."
