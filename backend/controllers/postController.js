import asyncHandler from "../utils/asyncHandler.js";
import ErrorResponse from "../utils/errorResponse.js";
import Post from "../models/Post.js";

/**
 * @desc    Get all posts (with pagination, search, and author filter)
 * @route   GET /api/posts?page=1&limit=10&search=keyword&author=userId
 * @access  Public
 */
export const getPosts = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.max(parseInt(req.query.limit) || 10, 1);
  const skip = (page - 1) * limit;

  const query = { published: true };

  if (req.query.search) {
    query.$text = { $search: req.query.search };
  }

  if (req.query.author) {
    query.author = req.query.author;
  }

  const [posts, total] = await Promise.all([
    Post.find(query)
      .populate("author", "name email avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Post.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: posts.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    posts,
  });
});

/**
 * @desc    Get a single post by ID
 * @route   GET /api/posts/:id
 * @access  Public
 */
export const getPostById = asyncHandler(async (req, res, next) => {
  const post = await Post.findById(req.params.id).populate("author", "name email avatar");

  if (!post) {
    return next(new ErrorResponse(`Post not found with id ${req.params.id}`, 404));
  }

  res.status(200).json({ success: true, post });
});

/**
 * @desc    Create a new post
 * @route   POST /api/posts
 * @access  Private
 */
export const createPost = asyncHandler(async (req, res) => {
  const { title, content, tags, coverImage, published } = req.body;

  const post = await Post.create({
    title,
    content,
    tags,
    coverImage,
    published,
    author: req.user._id, // taken from the authenticated user, not the client
  });

  res.status(201).json({ success: true, post });
});

/**
 * @desc    Update a post (only by its author)
 * @route   PUT /api/posts/:id
 * @access  Private
 */
export const updatePost = asyncHandler(async (req, res, next) => {
  let post = await Post.findById(req.params.id);

  if (!post) {
    return next(new ErrorResponse(`Post not found with id ${req.params.id}`, 404));
  }

  if (post.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return next(new ErrorResponse("Not authorized to update this post", 403));
  }

  const allowedFields = ["title", "content", "tags", "coverImage", "published"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) post[field] = req.body[field];
  });

  await post.save();

  res.status(200).json({ success: true, post });
});

/**
 * @desc    Delete a post (only by its author)
 * @route   DELETE /api/posts/:id
 * @access  Private
 */
export const deletePost = asyncHandler(async (req, res, next) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return next(new ErrorResponse(`Post not found with id ${req.params.id}`, 404));
  }

  if (post.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return next(new ErrorResponse("Not authorized to delete this post", 403));
  }

  await post.deleteOne();

  res.status(200).json({ success: true, message: "Post deleted successfully" });
});

/**
 * @desc    Get all posts belonging to the logged-in user (including unpublished)
 * @route   GET /api/posts/me/all
 * @access  Private
 */
export const getMyPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: posts.length, posts });
});
