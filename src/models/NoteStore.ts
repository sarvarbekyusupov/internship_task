import { Note, CreateNoteInput, UpdateNoteInput } from '../types';
import { Note as INote } from './Note';

export class NoteStore {
  private static instance: NoteStore;
  private isInitialized: boolean = false;

  private constructor() {}

  public static getInstance(): NoteStore {
    if (!NoteStore.instance) {
      NoteStore.instance = new NoteStore();
    }
    return NoteStore.instance;
  }

  private async ensureInitialized(): Promise<void> {
    if (!this.isInitialized) {
      await this.initializeWithSampleData();
      this.isInitialized = true;
    }
  }

  private async initializeWithSampleData(): Promise<void> {
    try {
      const existingNotes = await INote.countDocuments();
      if (existingNotes === 0) {
        const sampleNotes: CreateNoteInput[] = [
          {
            title: 'Welcome to Notes API',
            content: 'This is a sample note to demonstrate the REST API functionality. You can create, read, update, and delete notes.'
          },
          {
            title: 'Getting Started',
            content: 'To create a new note, send a POST request to /api/notes with title and content in the request body.'
          },
          {
            title: 'Features',
            content: 'This API supports pagination, search functionality, and proper error handling with meaningful HTTP status codes.'
          }
        ];

        await INote.insertMany(sampleNotes);
        console.log('📝 Sample notes created in MongoDB');
      }
    } catch (error) {
      console.error('❌ Error initializing sample data:', error);
    }
  }

  async createNote(input: CreateNoteInput): Promise<Note> {
    await this.ensureInitialized();

    try {
      const newNote = new INote({
        title: input.title.trim(),
        content: input.content.trim()
      });

      const savedNote = await newNote.save();

      return {
        id: savedNote._id.toString(),
        title: savedNote.title,
        content: savedNote.content,
        createdAt: savedNote.createdAt,
        updatedAt: savedNote.updatedAt
      };
    } catch (error) {
      console.error('❌ Error creating note:', error);
      throw error;
    }
  }

  async getAllNotes(): Promise<Note[]> {
    await this.ensureInitialized();

    try {
      const notes = await INote.find().sort({ createdAt: -1 });

      return notes.map((note: any) => ({
        id: note._id.toString(),
        title: note.title,
        content: note.content,
        createdAt: note.createdAt,
        updatedAt: note.updatedAt
      }));
    } catch (error) {
      console.error('❌ Error getting all notes:', error);
      throw error;
    }
  }

  async getNoteById(id: string): Promise<Note | undefined> {
    await this.ensureInitialized();

    try {
      const note = await INote.findById(id);

      if (!note) return undefined;

      return {
        id: note._id.toString(),
        title: note.title,
        content: note.content,
        createdAt: note.createdAt,
        updatedAt: note.updatedAt
      };
    } catch (error) {
      console.error('❌ Error getting note by ID:', error);
      return undefined;
    }
  }

  async updateNote(id: string, input: UpdateNoteInput): Promise<Note | undefined> {
    await this.ensureInitialized();

    try {
      const updateData: any = {};
      if (input.title) updateData.title = input.title.trim();
      if (input.content) updateData.content = input.content.trim();

      const updatedNote = await INote.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );

      if (!updatedNote) return undefined;

      return {
        id: updatedNote._id.toString(),
        title: updatedNote.title,
        content: updatedNote.content,
        createdAt: updatedNote.createdAt,
        updatedAt: updatedNote.updatedAt
      };
    } catch (error) {
      console.error('❌ Error updating note:', error);
      throw error;
    }
  }

  async deleteNote(id: string): Promise<boolean> {
    await this.ensureInitialized();

    try {
      const result = await INote.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      console.error('❌ Error deleting note:', error);
      return false;
    }
  }

  async searchNotes(query: string): Promise<Note[]> {
    await this.ensureInitialized();

    try {
      const notes = await INote.search(query);

      return notes.map((note: any) => ({
        id: note._id.toString(),
        title: note.title,
        content: note.content,
        createdAt: note.createdAt,
        updatedAt: note.updatedAt
      }));
    } catch (error) {
      console.error('❌ Error searching notes:', error);
      throw error;
    }
  }
}

export const noteStore = NoteStore.getInstance();