const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongoosePaginate = require('mongoose-paginate-v2');

const postSchema = new Schema({
    caption: { type: String, required: true },
    images: [{ url: String, filename: String }],
    location: { type: String, default: '' },       // free-text location tag
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    comments: [{
        text: { type: String, required: true },
        author: { type: Schema.Types.ObjectId, ref: 'User' },
        createdAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

postSchema.plugin(mongoosePaginate);

module.exports = mongoose.model('Post', postSchema);
