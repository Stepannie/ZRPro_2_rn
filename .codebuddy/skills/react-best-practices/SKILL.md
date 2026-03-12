---
name: react-best-practices
description: This skill provides React and React Native development best practices, coding standards, and patterns. It should be used when writing, reviewing, or refactoring React/React Native code to ensure high quality, maintainable, and performant code.
---

# React 最佳实践技能

## 概述

本技能提供 React 和 React Native 开发的最佳实践、编码标准和设计模式。

## 核心原则

### 1. 组件设计
- **单一职责原则**: 每个组件只做一件事
- **组合优于继承**: 使用 props 和 children 组合组件
- **受控组件**: 优先使用受控组件管理表单状态

### 2. 状态管理
- **最小状态原则**: 只存储必要的状态
- **状态提升**: 将共享状态提升到最近的共同父组件
- **不可变性**: 使用展开运算符或 immer 更新状态

### 3. 性能优化
- **React.memo**: 对纯展示组件使用 memo
- **useMemo/useCallback**: 缓存昂贵的计算和回调
- **懒加载**: 使用 React.lazy 和 Suspense 分割代码

### 4. TypeScript 最佳实践
- **严格类型**: 启用 strict 模式
- **接口优先**: 优先使用 interface 定义对象类型
- **泛型组件**: 为可复用组件提供泛型支持

### 5. React Native 特定
- **样式管理**: 使用 StyleSheet.create 优化性能
- **平台适配**: 使用 Platform.select 处理平台差异
- **图片优化**: 使用适当尺寸的图片，启用缓存

## 代码规范

### 命名规范
- 组件: PascalCase (e.g., `UserProfile`)
- Hooks: camelCase 前缀 use (e.g., `useAuth`)
- 工具函数: camelCase (e.g., `formatDate`)
- 常量: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)

### 文件组织
```
src/
├── components/       # 可复用组件
│   ├── common/      # 通用基础组件
│   └── features/    # 功能特定组件
├── hooks/           # 自定义 Hooks
├── screens/         # 页面/屏幕组件
├── navigation/      # 导航配置
├── services/        # API 服务
├── utils/           # 工具函数
├── types/           # TypeScript 类型
└── constants/       # 常量定义
```

## 常见模式

### 自定义 Hook 模式
```typescript
// hooks/useAsync.ts
export function useAsync<T>(asyncFunction: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFunction();
      setData(result);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [asyncFunction]);

  return { data, loading, error, execute };
}
```

### 复合组件模式
```typescript
// components/Card/Card.tsx
export const Card = {
  Root: ({ children }: { children: React.ReactNode }) => (
    <View style={styles.card}>{children}</View>
  ),
  Header: ({ title }: { title: string }) => (
    <View style={styles.header}><Text>{title}</Text></View>
  ),
  Body: ({ children }: { children: React.ReactNode }) => (
    <View style={styles.body}>{children}</View>
  ),
};
```

## 与现有技能结合使用

### brainstorming
在创意工作前，结合 React 最佳实践进行需求分析和设计探索。

### test-driven-development
编写 React 组件测试时，遵循 React Testing Library 的最佳实践。

### subagent-driven-development
分配 React 开发任务时，确保子代理遵循本技能的最佳实践。

### requesting-code-review
代码审查时，对照本技能的规范进行检查。

### verification-before-completion
验证 React 代码是否符合本技能的所有最佳实践。
