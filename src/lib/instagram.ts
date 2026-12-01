// The 3×3 grid on the homepage, in the order shown.
//
// To change a slot:
//   postUrl        the post's own link, ".../p/ABC123/" or ".../reel/ABC123/".
//                  A share link (".../share/...") won't embed; open it and copy
//                  the address it lands on. Empty = placeholder, not clickable.
//   shareUrl       the share link it came from, if any (kept for reference)
//   thumbnailPath  an image saved in public/instagram/, shown cropped to a square
//   isVideo        true for reels and videos (shows the play icon)
//   caption        short text, used as the image description

export type InstagramPost = {
  postUrl: string;
  shareUrl?: string;
  thumbnailPath: string;
  isVideo: boolean;
  caption: string;
};

export const instagramPosts: InstagramPost[] = [
  {
    postUrl: "https://www.instagram.com/reel/De9hU95CFSt/",
    shareUrl: "https://www.instagram.com/share/G6hPp7FZC",
    thumbnailPath: "/instagram/01.jpg",
    isVideo: true,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/reel/DgUusvrOZUL/",
    shareUrl: "https://www.instagram.com/share/KPPyrzPH5",
    thumbnailPath: "/instagram/02.jpg",
    isVideo: true,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/reel/DepAws6DcsH/",
    shareUrl: "https://www.instagram.com/share/QBuFfbqfi",
    thumbnailPath: "/instagram/03.jpg",
    isVideo: true,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/reel/DemZr3XC4a8/",
    shareUrl: "https://www.instagram.com/share/FrNctwH7e",
    thumbnailPath: "/instagram/04.jpg",
    isVideo: true,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/p/DeOt_dZiK48/",
    shareUrl: "https://www.instagram.com/share/EDb7_tdFs",
    thumbnailPath: "/instagram/05.jpg",
    isVideo: false,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/reel/DLAFvPtJvlV/",
    shareUrl: "https://www.instagram.com/share/IPWdgN1l0",
    thumbnailPath: "/instagram/06.jpg",
    isVideo: true,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/reel/DLcOPoxsHVz/",
    shareUrl: "https://www.instagram.com/share/EAbGLazMd",
    thumbnailPath: "/instagram/07.jpg",
    isVideo: true,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/p/C1Eh_zpMmlP/",
    shareUrl: "https://www.instagram.com/share/EDr2Pqx3q",
    thumbnailPath: "/instagram/08.jpg",
    isVideo: false,
    caption: "",
  },
  {
    postUrl: "https://www.instagram.com/p/C1EjHGzMuwT/",
    shareUrl: "https://www.instagram.com/share/GG6FI39hM",
    thumbnailPath: "/instagram/09.jpg",
    isVideo: false,
    caption: "",
  },
];

/** The ID in a post, reel or video link, or null if the link has none */
export function instagramPostId(postUrl: string) {
  return postUrl.match(/instagram\.com\/(?:[^/]+\/)?(?:p|reel|tv)\/([A-Za-z0-9_-]+)/)?.[1] ?? null;
}
