import Note from "../model/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("error in getting all notes", error);
    res.status(500).json({ message: "Internal Server error" });
  }
}

export async function getNoteById(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    console.error("error in getting your note", error);
    res.status(500).json({ message: "Internal Server error" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
    console.log(title, content);
  } catch {
    console.error("error in creating notes", error);
    res.status(500).json({ message: "Internal Server error" });
  }
}

export async function updatedNote(req, res) {
  try {
    const { title, content } = req.body;
    await Note.findByIdAndUpdate(req.params.id, { title, content });

    const updatedNode = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true },
    );

    if (!updatedNode)
      return res.status(404).json({ message: "Note not found" });
    res.status(200).json({ updatedNode });
  } catch (error) {
    console.error("error in updating notes", error);
    res.status(500).json({ message: "Internal Server error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote)
      return res.status(404).json({ message: "Note not found for deleting" });
    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("error in updating notes", error);
    res.status(500).json({ message: "Internal Server error" });
  }
}
