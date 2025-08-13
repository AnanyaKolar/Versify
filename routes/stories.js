const express = require('express');
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Story = require('../models/Story');
const User = require('../models/User');

const router = express.Router();

// @route   GET api/stories
// @desc    Get all public stories
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { genre, search, page = 1, limit = 10 } = req.query;
    
    let query = { isPublic: true, status: 'published' };
    
    if (genre) {
      query.genre = genre;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    const stories = await Story.find(query)
      .populate('author', 'username profilePicture')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const count = await Story.countDocuments(query);
    
    res.json({
      stories,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/stories/genres
// @desc    Get all available genres
// @access  Public
router.get('/genres', async (req, res) => {
  try {
    const genres = await Story.distinct('genre');
    res.json(genres);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/stories/:id
// @desc    Get story by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id)
      .populate('author', 'username profilePicture bio')
      .populate('comments.user', 'username profilePicture');
    
    if (!story) {
      return res.status(404).json({ msg: 'Story not found' });
    }
    
    // Increment views
    story.views += 1;
    await story.save();
    
    res.json(story);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Story not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   POST api/stories
// @desc    Create a story
// @access  Private
router.post('/', [
  auth,
  [
    check('title', 'Title is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('content', 'Content is required').not().isEmpty(),
    check('genre', 'Genre is required').not().isEmpty()
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, description, content, genre, tags, coverImage } = req.body;

    const newStory = new Story({
      title,
      description,
      content,
      genre,
      tags: tags || [],
      coverImage: coverImage || '',
      author: req.user.id
    });

    const story = await newStory.save();
    await story.populate('author', 'username profilePicture');
    
    res.json(story);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/stories/:id
// @desc    Update a story
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    let story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ msg: 'Story not found' });
    }
    
    // Make sure user owns the story
    if (story.author.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    story = await Story.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    ).populate('author', 'username profilePicture');
    
    res.json(story);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Story not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/stories/:id
// @desc    Delete a story
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ msg: 'Story not found' });
    }
    
    // Make sure user owns the story
    if (story.author.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    await story.remove();
    
    res.json({ msg: 'Story removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Story not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   POST api/stories/:id/like
// @desc    Like or unlike a story
// @access  Private
router.post('/:id/like', auth, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ msg: 'Story not found' });
    }
    
    const likeIndex = story.likes.indexOf(req.user.id);
    
    if (likeIndex > -1) {
      // Unlike
      story.likes.splice(likeIndex, 1);
    } else {
      // Like
      story.likes.push(req.user.id);
    }
    
    await story.save();
    res.json(story.likes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/stories/:id/comment
// @desc    Add comment to a story
// @access  Private
router.post('/:id/comment', [
  auth,
  [check('text', 'Text is required').not().isEmpty()]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ msg: 'Story not found' });
    }
    
    const newComment = {
      text: req.body.text,
      user: req.user.id
    };
    
    story.comments.unshift(newComment);
    await story.save();
    
    await story.populate('comments.user', 'username profilePicture');
    
    res.json(story.comments);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router; 