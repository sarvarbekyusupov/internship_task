import mongoose, { Document, Schema, Model } from 'mongoose';

export interface INote extends Document {
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface INoteModel extends Model<INote> {
  search(query: string): Promise<INote[]>;
}

const NoteSchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
    minlength: [1, 'Title cannot be empty']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    trim: true,
    maxlength: [10000, 'Content cannot exceed 10,000 characters'],
    minlength: [1, 'Content cannot be empty']
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      (ret as any).id = ret._id;
      delete (ret as any)._id;
      delete (ret as any).__v;
      return ret;
    }
  }
});

// Index for search functionality
NoteSchema.index({ title: 'text', content: 'text' });

// Static method for search
NoteSchema.statics.search = function(query: string) {
  return this.find({
    $or: [
      { title: { $regex: query, $options: 'i' } },
      { content: { $regex: query, $options: 'i' } }
    ]
  }).sort({ createdAt: -1 });
};

export const Note = mongoose.model<INote, INoteModel>('Note', NoteSchema);