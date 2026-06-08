// Enums for post media types
enum MediaType {
  Image = "IMAGE",
  Video = "VIDEO",
  Carousel = "CAROUSEL"
}

// Interface representing an Instagram User profile
interface IGUser {
  id: string;
  username: string;
  avatarUrl: string;
  isVerified: boolean;
}

// Interface representing an individual post
interface IGPost {
  id: string;
  shortcode: string; // e.g., "DU9BKXUgUOw"
  author: IGUser;
  mediaType: MediaType;
  mediaUrls: string[];
  caption: string;
  likesCount: number;
  commentsCount: number;
  createdAt: Date;
  hasLiked?: boolean;
}

// Class to manage a user's feed
class InstagramFeedManager {
  private feed: IGPost[] = [];

  constructor(initialPosts: IGPost[] = []) {
    this.feed = initialPosts;
  }

  // Fetch a post safely using its unique URL shortcode
  public getPostByShortcode(shortcode: string): IGPost | undefined {
    return this.feed.find(post => post.shortcode === shortcode);
  }

  // Simulates liking a post, demonstrating immutable state updates
  public toggleLikePost(shortcode: string): void {
    this.feed = this.feed.map(post => {
      if (post.shortcode === shortcode) {
        const isCurrentlyLiked = !!post.hasLiked;
        return {
          ...post,
          hasLiked: !isCurrentlyLiked,
          likesCount: isCurrentlyLiked ? post.likesCount - 1 : post.likesCount + 1
        };
      }
      return post;
    });
  }
}

// --- Example Usage ---
const sampleFeed = new InstagramFeedManager([
  {
    id: "post_109238",
    shortcode: "DU9BKXUgUOw",
    author: {
      id: "usr_77",
      username: "tech_guru",
      avatarUrl: "https://assets.example.com/avatar.jpg",
      isVerified: true
    },
    mediaType: MediaType.Image,
    mediaUrls: ["https://assets.example.com/typescript-tip.jpg"],
    caption: "Check out this incredible TypeScript typing tip! 🔥 #coding",
    likesCount: 1420,
    commentsCount: 89,
    createdAt: new Date()
  }
]);

// Safely access the data structure mimicking the link
const targetedPost = sampleFeed.getPostByShortcode("DU9BKXUgUOw");
console.log(targetedPost?.caption);