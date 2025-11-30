import { create } from "zustand";

export interface Note {
  id: string;
  title: string;
  content: string;
}

interface NoteStoreState {
  notes: Note[];
  addNewNote: (title: string, content: string) => void;
  removeNote: (id: string) => void;
  getNoteById: (id: string) => Note | undefined;
}

export const useNote = create<NoteStoreState>((set, get) => ({
  notes: [],
  addNewNote: (title: string, content: string) =>
    set((state) => ({
      notes: [
        ...state.notes,
        { title: title, content: content, id: Date.now().toString() },
      ],
    })),
  removeNote: (id: string) => {
    set((state) => ({
      notes: state.notes.filter((note) => note.id !== id),
    }));
  },
  getNoteById: (id: string) => {
    return get().notes.find((note) => note.id === id);
  },
}));
