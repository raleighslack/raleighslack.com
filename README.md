# raleighslack

My portfolio and blog, built with Next.js, TypeScript and Tailwind CSS.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Add a post

1. Create `src/content/posts/my-post.mdx`. The file name becomes the address: `/blog/my-post`.
2. Start it with a title and date:

   ```
   ---
   title: My post
   date: 2027-01-15
   description: One sentence for search results.
   draft: true
   ---
   ```

3. Write the rest in Markdown. Remove `draft: true` to publish.
4. To offer downloads, put the files in `public/files/my-post/`. These are public as soon as you deploy, even if the post is a draft.

## Add a project

Put a photo in `src/images/` and copy one of the files in `src/content/projects/`.

## Add the résumé

Save it as `public/resume.pdf`. The menu link appears once the file exists.
