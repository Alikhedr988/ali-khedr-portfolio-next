// The 3×3 grid on the homepage, in the order shown.
//
// To fill a slot:
//   postUrl        the post's link, e.g. "https://www.instagram.com/p/ABC123/"
//                  or ".../reel/ABC123/". Empty = placeholder, not clickable.
//   thumbnailPath  a square image saved in public/instagram/
//   isVideo        true for reels and videos (shows the play icon)
//   caption        short text, used as the image description and under the post

export type InstagramPost = {
  postUrl: string;
  thumbnailPath: string;
  isVideo: boolean;
  caption: string;
};

export const instagramPosts: InstagramPost[] = [
  { postUrl: "", thumbnailPath: "/instagram/01.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/02.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/03.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/04.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/05.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/06.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/07.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/08.jpg", isVideo: false, caption: "" },
  { postUrl: "", thumbnailPath: "/instagram/09.jpg", isVideo: false, caption: "" },
];

/** The ID in a post, reel or video link, or null if the link has none */
export function instagramPostId(postUrl: string) {
  return postUrl.match(/instagram\.com\/(?:[^/]+\/)?(?:p|reel|tv)\/([A-Za-z0-9_-]+)/)?.[1] ?? null;
}
