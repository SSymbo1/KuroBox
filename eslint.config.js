import antfu from '@antfu/eslint-config';

export default antfu({
  gitignore: true,
  vue: true,
  typescript: true,
  formatters: {
    css: true,
    html: true,
  },
  rules: {
    // 格式化规则：分号
    'style/semi': ['error', 'always'], // 强制末尾分号
    // 格式化规则：引号
    'style/quotes': ['error', 'single'], // 强制单引号
    // 格式化规则：括号风格
    'style/brace-style': ['error', '1tbs', { allowSingleLine: true }],
    // 格式化规则：缩进
    'style/indent': ['error', 2],
    // 格式化规则：尾逗号
    'style/comma-dangle': ['error', {
      arrays: 'always-multiline',
      objects: 'always-multiline',
      imports: 'always-multiline',
      exports: 'always-multiline',
      functions: 'never',
    }],
    'style/max-len': ['error', {
      code: 120, // 一行最大字符数
      tabWidth: 2, // tab 宽度
      ignoreComments: true, // 忽略注释中的换行检查
      ignoreStrings: true, // 忽略字符串中的换行检查（如长字符串）
      ignoreTemplateLiterals: true, // 忽略模板字符串中的换行检查
      ignoreRegExpLiterals: true, // 忽略正则表达式中的换行检查
    }],
    'antfu/top-level-function': 'off',
    'style/linebreak-style': ['error', 'unix'],
    'no-console': ['error', { allow: ['log', 'warn', 'error'] }],
  },
});
