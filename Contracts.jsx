import React, { useRef, useEffect, useState } from 'react';
import { FileText, Save, Download, Clock, Upload, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
const Contracts = () => {
  const { contractContent, saveContract, addNotification } = useGlobalState();
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [wordCount, setWordCount] = useState(0);
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== contractContent) {
      editorRef.current.innerHTML = contractContent;
      updateWordCount();
    }
  }, []); // Only run on mount
  const updateWordCount = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText || '';
      setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
    }
  };
  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current.focus();
  };
  const handleSave = () => {
    if (editorRef.current) {
      saveContract(editorRef.current.innerHTML, 'Manual Draft Save');
    }
  };
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      // Format line breaks and convert to HTML
      const html = text
        .split('\n')
        .map(line => line.trim() === '' ? '<br/>' : `<p>${line}</p>`)
        .join('');
      if (editorRef.current) {
        editorRef.current.innerHTML = html;
        updateWordCount();
      }
      saveContract(html, `Imported: ${file.name}`);
      addNotification(`Document "${file.name}" imported successfully!`, 'success');
    };
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      reader.readAsText(file);
    } else {
      // For .doc/.docx/.pdf, just show a message (can't parse without backend)
      addNotification('For best results, import a .txt file. Other formats shown as placeholder.', 'warning');
      if (editorRef.current) {
        const placeholder = `<h2>${file.name}</h2><p>Document contents loaded. This is a demonstration import for the file: <strong>${file.name}</strong>.</p><p>In a production environment, a server-side parser would extract the full text. You can now edit this document freely.</p><p>Add your clauses below:</p><br/><p>AGREEMENT entered into as of the date of import...</p>`;
        editorRef.current.innerHTML = placeholder;
        updateWordCount();
      }
      saveContract(editorRef.current.innerHTML, `Imported: ${file.name}`);
    }
    e.target.value = '';
  };
  const handleExport = () => {
    const element = editorRef.current;
    if (!element) return;
    // Use browser print API for clean PDF
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>LexSlate Contract</title>
          <style>
            body { font-family: Georgia, serif; max-width: 800px; margin: 40px auto; line-height: 1.8; color: #1a1a1a; }
            h1, h2, h3 { font-family: Georgia, serif; color: #1a1a1a; }
            blockquote { border-left: 3px solid #a8824b; padding-left: 16px; color: #555; }
            @media print { body { margin: 20px; } }
          </style>
        </head>
        <body>${element.innerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => { printWindow.print(); printWindow.close(); }, 500);
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 h-[calc(100vh-2rem)] flex flex-col"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <FileText className="text-gold" size={28} /> Contract Editor
          </h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
            <span className="flex items-center gap-1"><Clock size={14} /> Auto-saves on blur</span>
            <span className="flex items-center gap-1 text-gold/70">{wordCount} words</span>
          </div>
        </div>
        <div className="flex gap-3">
          <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".txt,.doc,.docx,.pdf" />
          <button
            onClick={() => fileInputRef.current.click()}
            className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg font-medium transition-colors text-sm flex items-center gap-2 text-ivory"
          >
            <Upload size={16} /> Import Doc
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg font-medium transition-colors text-sm flex items-center gap-2 text-ivory">
            <Save size={16} /> Save Draft
          </button>
          <button onClick={handleExport} className="px-4 py-2 bg-gold text-black hover:bg-yellow-600 rounded-lg font-medium transition-colors text-sm shadow-lg shadow-gold/20 flex items-center gap-2">
            <Download size={16} /> Export PDF
          </button>
        </div>
      </div>
      <div className="flex-1 glass-panel rounded-2xl overflow-hidden flex flex-col border-white/10">
        {/* Toolbar */}
        <div className="bg-white/5 border-b border-white/10 p-2 flex flex-wrap gap-1 items-center">
          <button onClick={() => execCommand('bold')} title="Bold" className="w-8 h-8 font-bold text-ivory hover:bg-white/10 rounded flex items-center justify-center">B</button>
          <button onClick={() => execCommand('italic')} title="Italic" className="w-8 h-8 italic text-ivory hover:bg-white/10 rounded flex items-center justify-center">I</button>
          <button onClick={() => execCommand('underline')} title="Underline" className="w-8 h-8 underline text-ivory hover:bg-white/10 rounded flex items-center justify-center">U</button>
          <button onClick={() => execCommand('strikeThrough')} title="Strikethrough" className="w-8 h-8 line-through text-ivory hover:bg-white/10 rounded flex items-center justify-center text-sm">S</button>
          <span className="w-px h-6 bg-white/20 mx-1 self-center"></span>
          <button onClick={() => execCommand('formatBlock', 'H1')} className="px-2 h-8 font-heading text-ivory hover:bg-white/10 rounded text-sm font-bold">H1</button>
          <button onClick={() => execCommand('formatBlock', 'H2')} className="px-2 h-8 font-heading text-ivory hover:bg-white/10 rounded text-sm font-bold">H2</button>
          <button onClick={() => execCommand('formatBlock', 'P')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-xs">¶</button>
          <span className="w-px h-6 bg-white/20 mx-1 self-center"></span>
          <button onClick={() => execCommand('formatBlock', 'BLOCKQUOTE')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-sm">&ldquo;Quote&rdquo;</button>
          <button onClick={() => execCommand('insertUnorderedList')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-sm">• List</button>
          <button onClick={() => execCommand('insertOrderedList')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-sm">1. List</button>
          <span className="w-px h-6 bg-white/20 mx-1 self-center"></span>
          <button onClick={() => execCommand('justifyLeft')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-xs">Left</button>
          <button onClick={() => execCommand('justifyCenter')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-xs">Center</button>
          <button onClick={() => execCommand('justifyRight')} className="px-2 h-8 text-ivory hover:bg-white/10 rounded text-xs">Right</button>
          <span className="ml-auto flex items-center gap-1 text-xs text-yellow-400/70 bg-yellow-400/5 border border-yellow-400/20 rounded-lg px-3 py-1">
            <AlertTriangle size={12}/> Risk scan on save
          </span>
        </div>
        <div className="flex-1 bg-black/30 p-12 overflow-y-auto custom-scrollbar">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={updateWordCount}
            onBlur={() => {
              if (editorRef.current && editorRef.current.innerHTML !== contractContent) {
                saveContract(editorRef.current.innerHTML, 'Auto-save Draft');
              }
            }}
            style={{
              '--tw-prose-headings': '#F5F1EA',
            }}
            className="max-w-3xl mx-auto text-gray-300 font-serif leading-relaxed text-lg outline-none min-h-full
              [&_h1]:text-3xl [&_h1]:font-heading [&_h1]:text-ivory [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:border-b [&_h1]:border-gold/30 [&_h1]:pb-2
              [&_h2]:text-2xl [&_h2]:font-heading [&_h2]:text-ivory [&_h2]:mb-3 [&_h2]:mt-5
              [&_blockquote]:border-l-4 [&_blockquote]:border-gold/50 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-400 [&_blockquote]:my-4
              [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1
              [&_p]:mb-3 [&_strong]:text-ivory"
          />
        </div>
      </div>
    </motion.div>
  );
};
export default Contracts;