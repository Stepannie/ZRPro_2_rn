#!/usr/bin/env bash

set -euo pipefail

# 参数
REPO_NAME="${1:-}"
SOURCE_DIR="${2:-.}"
BRANCH_NAME="${3:-main}"
COMMIT_MSG="${4:-init project}"
GITHUB_OWNER="${5:-Stepannie}"
TARGET_DIR="${6:-}"

if [ -z "$REPO_NAME" ]; then
  echo "用法:"
  echo "./publish_to_github.sh <repo_name> [source_dir] [branch] [commit] [owner]"
  echo ""
  echo "示例:"
  echo "./publish_to_github.sh pythonMenu"
  exit 1
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "错误: 未安装 GitHub CLI (gh)"
  echo "安装: brew install gh"
  exit 1
fi

REMOTE_URL="https://github.com/${GITHUB_OWNER}/${REPO_NAME}.git"

SOURCE_DIR="$(cd "$SOURCE_DIR" && pwd)"

if [ -z "$TARGET_DIR" ]; then
  TARGET_DIR="/tmp/${REPO_NAME}-github-$(date +%Y%m%d%H%M%S)"
fi

echo "源目录: $SOURCE_DIR"
echo "副本目录: $TARGET_DIR"
echo "GitHub仓库: $REMOTE_URL"

mkdir -p "$TARGET_DIR"

echo "==> 复制项目文件 (排除 .git)"
rsync -a \
  --exclude='.git' \
  --exclude='.git/' \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='build' \
  --exclude='.DS_Store' \
  "$SOURCE_DIR"/ "$TARGET_DIR"/

cd "$TARGET_DIR"

echo "==> 初始化 Git"
git init
git add .

if git diff --cached --quiet; then
  echo "没有可提交文件"
  exit 1
fi

git commit -m "$COMMIT_MSG"
git branch -M "$BRANCH_NAME"

echo "==> 检查 GitHub 仓库是否存在"

if gh repo view "${GITHUB_OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
  echo "仓库已存在"
else
  echo "==> 自动创建 GitHub 仓库"
  gh repo create "${GITHUB_OWNER}/${REPO_NAME}" \
    --public \
    --confirm
fi

echo "==> 添加远程仓库"
git remote add origin "$REMOTE_URL"

echo "==> 推送代码"
git push -u origin "$BRANCH_NAME"

echo ""
echo "完成"
echo "GitHub仓库: https://github.com/${GITHUB_OWNER}/${REPO_NAME}"
echo "原 GitLab 项目未受影响"
echo "副本目录: $TARGET_DIR"