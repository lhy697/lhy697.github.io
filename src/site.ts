export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const github = 'https://github.com/lhy697';
export const siteTitle = '刘浩宇 · Harry Liu';
export const description = '刘浩宇，西安电子科技大学软件工程本科生。这里整理了我的 Mini-GPT 从零实现、SGLang 推理性能实验、Linux 系统项目和技术笔记。';
export const projectOrder = ['mini-gpt', 'sglang', 'openkylin', 'forgemind', 'smartchange', 'drying-model'];
export const dateLabel = (date: Date) => date.toISOString().slice(0, 10).replaceAll('-', '.');
export const navigation = [
  ['首页', '', 'Home'], ['关于', 'about/', 'About'], ['研究', 'research/', 'Research'],
  ['项目', 'projects/', 'Projects'], ['文章', 'blog/', 'Blog'], ['知识库', 'notes/', 'Notes'],
  ['联系', 'contact/', 'Contact'],
];
