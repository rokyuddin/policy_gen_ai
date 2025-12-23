
import React, { useState, useRef, useEffect } from 'react';
import { Copy, Download, Save, Check, FileText, Bold, Italic, List, Heading1, Heading2, Underline, Type } from 'lucide-react';

interface PolicyEditorProps {
  content: string;
  onSave: (newContent: string) => void;
  title: string;
}

export const PolicyEditor: React.FC<PolicyEditorProps> = ({ content, onSave, title }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  // Initialize editor content once
  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML) {
      // Basic conversion from markdown-ish to simple HTML for initial load
      const htmlContent = content
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
        .replace(/\*(.*)\*/gim, '<i>$1</i>')
        .replace(/\n/g, '<br/>');
      editorRef.current.innerHTML = htmlContent;
    }
  }, [content]);

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  const handleCopy = () => {
    if (editorRef.current) {
      const plainText = editorRef.current.innerText;
      navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = () => {
    if (editorRef.current) {
      onSave(editorRef.current.innerHTML);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleDownload = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      const element = document.createElement("a");
      const file = new Blob([html], { type: 'text/html' });
      element.href = URL.createObjectURL(file);
      element.download = `${title.replace(/\s+/g, '_').toLowerCase()}_policy.html`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Drafted by PolicyGen AI</p>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button 
            onClick={handleCopy}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            title="Copy Plain Text"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button 
            onClick={handleDownload}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            title="Download HTML"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-none"
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved ? 'Saved' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col transition-colors">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <ToolbarButton onClick={() => execCommand('bold')} icon={<Bold className="w-4 h-4" />} title="Bold" />
          <ToolbarButton onClick={() => execCommand('italic')} icon={<Italic className="w-4 h-4" />} title="Italic" />
          <ToolbarButton onClick={() => execCommand('underline')} icon={<Underline className="w-4 h-4" />} title="Underline" />
          <div className="w-px h-6 bg-gray-100 dark:bg-gray-800 mx-1" />
          <ToolbarButton onClick={() => execCommand('formatBlock', 'h1')} icon={<Heading1 className="w-4 h-4" />} title="Heading 1" />
          <ToolbarButton onClick={() => execCommand('formatBlock', 'h2')} icon={<Heading2 className="w-4 h-4" />} title="Heading 2" />
          <ToolbarButton onClick={() => execCommand('formatBlock', 'p')} icon={<Type className="w-4 h-4" />} title="Paragraph" />
          <div className="w-px h-6 bg-gray-100 dark:bg-gray-800 mx-1" />
          <ToolbarButton onClick={() => execCommand('insertUnorderedList')} icon={<List className="w-4 h-4" />} title="Bullet List" />
        </div>

        {/* Editor Area */}
        <div className="p-4 sm:p-8 bg-gray-50 dark:bg-gray-950 flex justify-center min-h-[900px]">
          <div 
            ref={editorRef}
            contentEditable
            className="w-full max-w-[800px] p-6 sm:p-12 bg-white dark:bg-gray-900 shadow-2xl dark:shadow-black border border-gray-100 dark:border-gray-800 rounded-sm outline-none prose prose-blue dark:prose-invert prose-slate max-w-none transition-all text-gray-800 dark:text-gray-200 leading-relaxed overflow-y-auto"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px'
            }}
          />
        </div>
        
        <div className="mx-8 my-6 flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30">
          <div className="bg-blue-600 p-1.5 rounded-full">
            <Check className="w-4 h-4 text-white" />
          </div>
          <div className="text-sm">
            <p className="font-bold text-blue-900 dark:text-blue-300">Live Rich Text Editing</p>
            <p className="text-blue-700 dark:text-blue-400">Changes made here are stored directly in your local session. Export anytime.</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        [contenteditable] h1 { font-size: 2.25rem; font-weight: 800; margin-bottom: 1.5rem; color: #111827; }
        .dark [contenteditable] h1 { color: #f9fafb; }
        [contenteditable] h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2rem; margin-bottom: 1rem; color: #1f2937; border-bottom: 1px solid #f3f4f6; padding-bottom: 0.5rem; }
        .dark [contenteditable] h2 { color: #f3f4f6; border-color: #1f2937; }
        [contenteditable] p { margin-bottom: 1.25rem; color: #374151; }
        .dark [contenteditable] p { color: #d1d5db; }
        [contenteditable] ul { list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.25rem; }
        [contenteditable] b, [contenteditable] strong { font-weight: 700; color: #111827; }
        .dark [contenteditable] b, .dark [contenteditable] strong { color: #f9fafb; }
      `}} />
    </div>
  );
};

const ToolbarButton: React.FC<{ onClick: () => void; icon: React.ReactNode; title: string }> = ({ onClick, icon, title }) => (
  <button
    onClick={(e) => { e.preventDefault(); onClick(); }}
    className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg text-gray-600 dark:text-gray-400 transition-all active:scale-95"
    title={title}
  >
    {icon}
  </button>
);
