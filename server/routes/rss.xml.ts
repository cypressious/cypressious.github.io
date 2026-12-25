import { queryCollection } from '@nuxt/content/server';
import { Feed } from 'feed';

const siteUrl = 'https://rakhman.info';
const author = { name: 'Kirill Rakhman' };

export default defineEventHandler(async event => {
    const posts = await queryCollection(event, 'posts')
        .select('title', 'description', 'date', 'slug')
        .order('date', 'DESC')
        .all();

    const feed = new Feed({
        title: 'Kirill Rakhman\'s Dev Blog',
        description: 'Personal Website & Blog of Kirill Rakhman',
        id: `${siteUrl}/blog/`,
        link: `${siteUrl}/blog/`,
        feedLinks: { rss: `${siteUrl}/rss.xml` },
        language: 'en',
        copyright: '',
        updated: posts[0] && new Date(posts[0].date),
        author
    });

    for (const post of posts) {
        feed.addItem({
            title: post.title,
            description: post.description,
            link: `${siteUrl}/blog/${post.slug}/`,
            date: new Date(post.date),
            author: [author]
        });
    }

    setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8');

    return feed.rss2();
});
