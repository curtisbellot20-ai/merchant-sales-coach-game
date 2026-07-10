import { useState } from 'react';
import { useAgent } from '../hooks/useAgent';

const TAGS = [
  { id: 'objection', label: 'Objection heard', color: 'red' },
  { id: 'line', label: 'Line that worked', color: 'green' },
  { id: 'pitch', label: 'Custom pitch', color: 'blue' },
];

const TAG_COLOR = { red: 'bg-red/15 text-red', green: 'bg-green/15 text-green', blue: 'bg-blue/15 text-blue' };

export default function AgentNotes() {
  const { agent, addNote, deleteNote } = useAgent();
  const [text, setText] = useState('');
  const [tag, setTag] = useState('line');

  if (!agent) return null;

  const submit = () => {
    if (!text.trim()) return;
    addNote(text.trim(), tag);
    setText('');
  };

  return (
    <div className="card p-5">
      <h3 className="font-semibold mb-3">Field Notes</h3>
      <div className="flex gap-2 mb-2">
        {TAGS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTag(t.id)}
            className={`px-2 py-1 rounded-full text-xs font-medium ${tag === t.id ? TAG_COLOR[t.color] : 'bg-surface2 text-muted'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Something a real merchant said, a line that worked, a pitch you built..."
        rows={2}
        className="w-full bg-surface2 border border-border rounded-lg px-3 py-2 outline-none focus:border-green text-sm resize-none"
      />
      <button onClick={submit} className="btn-secondary w-full mt-2 text-sm">
        Save Note
      </button>

      <div className="space-y-2 mt-4 max-h-72 overflow-y-auto">
        {agent.notes.length === 0 && <p className="text-muted text-sm text-center py-4">No notes yet.</p>}
        {agent.notes.map((n) => {
          const tagMeta = TAGS.find((t) => t.id === n.tag);
          return (
            <div key={n.id} className="card2 p-3">
              <div className="flex justify-between items-start mb-1">
                <span className={`px-2 py-0.5 rounded-full text-xs ${TAG_COLOR[tagMeta?.color] || ''}`}>{tagMeta?.label}</span>
                <button onClick={() => deleteNote(n.id)} className="text-muted hover:text-red text-xs">
                  ✕
                </button>
              </div>
              <p className="text-sm">{n.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
