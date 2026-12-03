import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { href } from '../site';
export async function GET(context: APIContext) {
  const articles = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({ title: 'Harry Liu · 技术文章', description: '大模型推理、计算机系统与工程实践。', site: context.site!, items: articles.map(({ id, data }) => ({ title: data.title, description: data.description, pubDate: data.date, link: href(`blog/${id}/`) })), customData: '<language>zh-CN</language>' });
}
