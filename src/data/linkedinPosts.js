// LinkedIn posts shown in the home page's "Latest from LinkedIn" section (above the FAQ).
// While this list is empty the whole section stays hidden.
//
// To add a post:
//   1. Open the post on LinkedIn, click "..." (top right of the post) > "Embed this post".
//   2. Copy the src="..." value from the code LinkedIn shows. It looks like
//      https://www.linkedin.com/embed/feed/update/urn:li:share:1234567890123456789
//   3. Add one entry below, newest first:
//        { src: '<that URL>', title: '<short description of the post>' },
//      `title` is read out by screen readers for the embed, so describe the post.
//      Optional `height` (pixels, default 600): set it to the height LinkedIn's embed code
//      gives if the post is cut off or has empty space.
//
// Only real MGA posts. Entries whose src is not a linkedin.com/embed/ URL are ignored.

export const linkedinPosts = []
