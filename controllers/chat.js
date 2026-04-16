const Conversation = require('../models/conversation.js');
const Listing = require('../models/listing.js');
const Experience = require('../models/experience.js');
const ExpressError = require('../utils/ExpressError.js');

// GET /chat — list all conversations for current user
module.exports.index = async (req, res) => {
    const conversations = await Conversation.find({
        participants: req.user._id
    }).populate('participants', 'username')
      .populate('listing', 'title image')
      .sort({ lastMessage: -1 });
    res.render('chat/index', { conversations });
};

// GET /chat/start/:listingId — start or resume chat with host
module.exports.startChat = async (req, res) => {
    const listing = await Listing.findById(req.params.listingId).populate('owner', 'username');
    if (!listing) { req.flash('error', 'Listing not found'); return res.redirect('/listings'); }

    if (listing.owner._id.equals(req.user._id)) {
        req.flash('error', "You can't chat with yourself");
        return res.redirect('/listings/' + listing._id);
    }

    let conversation = await Conversation.findOne({
        listing: listing._id,
        participants: { $all: [req.user._id, listing.owner._id] }
    });

    if (!conversation) {
        conversation = new Conversation({
            listing: listing._id,
            participants: [req.user._id, listing.owner._id],
            messages: []
        });
        await conversation.save();
    }

    res.redirect('/chat/' + conversation._id);
};

// GET /chat/:id — open a conversation
module.exports.show = async (req, res) => {
    const conversation = await Conversation.findById(req.params.id)
        .populate('participants', 'username')
        .populate('listing', 'title image location')
        .populate('messages.sender', 'username');

    if (!conversation) throw new ExpressError(404, 'Conversation not found');

    // Check user is a participant
    const isParticipant = conversation.participants.some(p => p._id.equals(req.user._id));
    if (!isParticipant) throw new ExpressError(403, 'Not authorized');

    // Mark messages as read
    conversation.messages.forEach(m => {
        if (!m.sender._id.equals(req.user._id)) m.read = true;
    });
    await conversation.save();

    const otherUser = conversation.participants.find(p => !p._id.equals(req.user._id));
    res.render('chat/show', { conversation, otherUser });
};

// GET /chat/start-guide/:experienceId — chat with tour guide
module.exports.startGuideChat = async (req, res) => {
    const experience = await Experience.findById(req.params.experienceId).populate('guide', 'username');
    if (!experience) { req.flash('error', 'Experience not found'); return res.redirect('/experiences'); }

    if (experience.guide._id.equals(req.user._id)) {
        req.flash('error', "You can't message yourself");
        return res.redirect('/experiences/' + experience._id);
    }

    let conversation = await Conversation.findOne({
        participants: { $all: [req.user._id, experience.guide._id] },
        experience: experience._id
    });

    if (!conversation) {
        conversation = new Conversation({
            experience: experience._id,
            participants: [req.user._id, experience.guide._id],
            messages: []
        });
        await conversation.save();
    }

    res.redirect('/chat/' + conversation._id);
};
