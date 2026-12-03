import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Textarea } from "@/app/components/ui/textarea";
import { Input } from "@/app/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/app/components/ui/dialog";
import { Users, MessageCircle, Heart, Shield, Plus, Clock } from "lucide-react";
import { toast } from "sonner";
import { api, ApiList } from "@/app/lib/api";

interface Post {
  id: string;
  username: string;
  avatar: string;
  category: string;
  title: string;
  content: string;
  timestamp: number;
  likes: number;
  replies: number;
}

export function CommunityForum() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("share");
  const [username, setUsername] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const categories = [
    { id: "all", label: "All Posts", icon: Users },
    { id: "share", label: "Share Your Story", icon: Heart },
    { id: "questions", label: "Ask Questions", icon: MessageCircle },
    { id: "support", label: "Support Each Other", icon: Shield },
  ];

  const avatarColors = ["#9fb8d3", "#b8d4c2", "#d4b8d8", "#e6c8a8", "#f0b4b4"];

  useEffect(() => {
    api<ApiList<Post>>("/forum/posts/").then(({ results }) => setPosts(results)).catch(() => toast.error("Could not load community posts. Check that the backend is running."));
    const storedUsername = localStorage.getItem("forumUsername");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const createPost = async () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error("Please fill in both title and content");
      return;
    }

    if (!username.trim()) {
      toast.error("Please enter a username");
      return;
    }

    try {
      await api<{ status: string }>("/forum/posts/", { method: "POST", body: JSON.stringify({ username, category: newPostCategory, title: newPostTitle, content: newPostContent }) });
      localStorage.setItem("forumUsername", username);
      toast.success("Your post was sent for moderator review.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit your post.");
      return;
    }
    setNewPostTitle("");
    setNewPostContent("");
    setIsDialogOpen(false);
  };

  const likePost = async (postId: string) => {
    try {
      const { likes } = await api<{ likes: number }>(`/forum/posts/${postId}/like/`, { method: "POST" });
      setPosts((current) => current.map((post) => post.id === postId ? { ...post, likes } : post));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not like post.");
    }
  };

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return "just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const [activeCategory, setActiveCategory] = useState("all");
  const filteredPosts = activeCategory === "all" 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl mb-4">Community Forum</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A safe, moderated space to share experiences, ask questions, and support each other
          </p>
        </motion.div>

        {/* Moderation Notice */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="mb-8 bg-gradient-to-br from-[#b4c7e7]/20 to-[#c8dbbe]/20 border-primary/20">
            <CardContent className="flex items-start gap-4 pt-6">
              <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium mb-2">Community Guidelines</h3>
                <p className="text-sm text-muted-foreground">
                  New posts stay hidden until a moderator approves them. Be kind and supportive,
                  and never share personal contact details. If you need help now, use Get Help Now.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Create Post Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-8"
        >
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full sm:w-auto gap-2">
                <Plus className="w-5 h-5" />
                Create New Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create a New Post</DialogTitle>
                <DialogDescription>
                  Share your thoughts, ask questions, or offer support to others
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <label className="text-sm mb-2 block">Username (Anonymous)</label>
                  <Input
                    placeholder="Choose a username..."
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Your chosen name and post will be stored for moderator review. Don’t include personal details.
                  </p>
                </div>
                <div>
                  <label className="text-sm mb-2 block">Category</label>
                  <Tabs value={newPostCategory} onValueChange={setNewPostCategory}>
                    <TabsList className="grid grid-cols-3 w-full">
                      <TabsTrigger value="share">Share Story</TabsTrigger>
                      <TabsTrigger value="questions">Ask Question</TabsTrigger>
                      <TabsTrigger value="support">Offer Support</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                <div>
                  <label className="text-sm mb-2 block">Title</label>
                  <Input
                    placeholder="Give your post a title..."
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm mb-2 block">Content</label>
                  <Textarea
                    placeholder="What would you like to share?"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    rows={6}
                    className="resize-none"
                  />
                </div>
                <Button onClick={createPost} className="w-full">
                  Post to Community
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full h-auto gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex items-center gap-2 py-3"
                  >
                    <Icon className="w-4 h-4" />
                    {category.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Users className="w-16 h-16 text-muted-foreground mb-4" />
                <p className="text-lg mb-2">No posts yet in this category</p>
                <p className="text-sm text-muted-foreground mb-6">
                  Be the first to share something!
                </p>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Post
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:transform-none cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                        style={{ backgroundColor: post.avatar }}
                      >
                        {post.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-medium">{post.username}</span>
                          <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full capitalize">
                            {post.category === "share" && "Story"}
                            {post.category === "questions" && "Question"}
                            {post.category === "support" && "Support"}
                          </span>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {getTimeAgo(post.timestamp)}
                          </span>
                        </div>
                        <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {post.content}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-6">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => likePost(post.id)}
                        className="gap-2"
                      >
                        <Heart className="w-4 h-4" />
                        {post.likes} {post.likes === 1 ? "Like" : "Likes"}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <MessageCircle className="w-4 h-4" />
                        {post.replies} {post.replies === 1 ? "Reply" : "Replies"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
