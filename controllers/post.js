const Post = require('../models/post.js');
const ExpressError = require('../utils/ExpressError.js');

module.exports.index = async (req, res) => {
    const { page = 1 } = req.query;
    const result = await Post.paginate({}, {
        page: parseInt(page), limit: 12,
        sort: { createdAt: -1 },
        populate: { path: 'author', select: 'username' }
    });
    res.render('posts/index', { posts: result.docs, currentPage: parseInt(page), totalPages: result.totalPages });
};

module.exports.renderNew = (req, res) => res.render('posts/new');

module.exports.create = async (req, res) => {
    if (!req.files || req.files.length === 0) {
        req.flash('error', 'Please upload at least one photo');
        return res.redirect('/posts/new');
    }
    const post = new Post({
        caption: req.body.caption,
        location: req.body.location || '',
        author: req.user._id,
        images: req.files.map(f => ({ url: f.path, filename: f.filename }))
    });
    await post.save();
    req.flash('success', 'Story shared!');
    res.redirect('/posts');
};

module.exports.show = async (req, res) => {
    const post = await Post.findById(req.params.id)
        .populate('author', 'username')
        .populate('comments.author', 'username');
    if (!post) { req.flash('error', 'Post not found'); return res.redirect('/posts'); }
    res.render('posts/show', { post });
};

module.exports.destroy = async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post) throw new ExpressError(404, 'Post not found');
    if (!post.author.equals(req.user._id)) {
        req.flash('error', 'Not authorized');
        return res.redirect('/posts');
    }
    await Post.findByIdAndDelete(req.params.id);
    req.flash('success', 'Post deleted');
    res.redirect('/posts');
};

// Toggle like (AJAX)
module.exports.toggleLike = async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post) return res.json({ error: 'Not found' });
    const userId = req.user._id;
    const liked = post.likes.some(id => id.toString() === userId.toString());
    if (liked) post.likes.pull(userId);
    else post.likes.push(userId);
    await post.save();
    res.json({ likes: post.likes.length, liked: !liked });
};

// Add comment (AJAX)
module.exports.addComment = async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post) return res.json({ error: 'Not found' });
    post.comments.push({ text: req.body.text, author: req.user._id });
    await post.save();
    res.json({ success: true, count: post.comments.length, username: req.user.username, text: req.body.text });
};
