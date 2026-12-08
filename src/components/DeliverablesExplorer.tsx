import React, { useState } from 'react';
import JSZip from 'jszip';
import { Folder, FileText, Copy, Check, Download } from 'lucide-react';
import type { DeliverableFolder } from '../types';

interface DeliverablesExplorerProps {
  folders: DeliverableFolder[];
}

export const DeliverablesExplorer: React.FC<DeliverablesExplorerProps> = ({ folders }) => {
  const [selectedFolder, setSelectedFolder] = useState<string>(
    folders[0]?.folder || '01_Problem_Canvas_and_Workflow'
  );
  const currentFolderObj =
    folders.find((f) => f.folder === selectedFolder) || folders[0];
  const [selectedFilePath, setSelectedFilePath] = useState<string>(
    folders[0]?.files[0]?.path || ''
  );
  const [copied, setCopied] = useState(false);

  const activeFile =
    currentFolderObj?.files.find((f) => f.path === selectedFilePath) ||
    currentFolderObj?.files[0];

  const handleSelectFolder = (folderName: string) => {
    setSelectedFolder(folderName);
    const fObj = folders.find((f) => f.folder === folderName);
    if (fObj && fObj.files[0]) {
      setSelectedFilePath(fObj.files[0].path);
    }
  };

  const handleCopy = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadFile = () => {
    if (!activeFile) return;
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownload11Folders = async () => {
    const zip = new JSZip();
    for (const folder of folders) {
      const dir = zip.folder(folder.folder);
      if (!dir) continue;
      for (const file of folder.files) {
        dir.file(file.name, file.content);
      }
    }
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HelpHive_CaseStudy88_11_Deliverable_Folders.zip';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Complete 11-Folder Case Study Deliverables
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Inspect, copy, or download every source file, prompt template, Apps Script (<span className="font-mono text-xs">.gs</span>), dataset, audit table, comparison, and viva guide directly from the workspace.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownload11Folders}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Download 11 Folders Only (.zip)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Folder + File List */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
          {folders.map((folder) => {
            const isOpen = folder.folder === currentFolderObj?.folder;
            return (
              <div key={folder.folder} className="p-2">
                <button
                  type="button"
                  onClick={() => handleSelectFolder(folder.folder)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded text-left text-xs font-semibold transition-colors ${
                    isOpen
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Folder className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate font-mono">{folder.folder}</span>
                </button>
                {isOpen && (
                  <div className="mt-1.5 pl-4 space-y-1">
                    {folder.files.map((file) => {
                      const isActive = activeFile?.path === file.path;
                      return (
                        <button
                          key={file.path}
                          type="button"
                          onClick={() => setSelectedFilePath(file.path)}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded text-left text-xs transition-colors ${
                            isActive
                              ? 'bg-blue-50 text-blue-800 font-medium'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <FileText className="w-3 h-3 shrink-0" />
                            <span className="truncate font-mono">{file.name}</span>
                          </span>
                          <span className="text-[11px] font-mono tabular-nums text-slate-400 shrink-0">
                            {(file.sizeBytes / 1024).toFixed(1)}k
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* File Viewer */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50">
            <div className="font-mono text-xs font-medium text-slate-800 truncate">
              {activeFile?.path || 'Select a file'}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-100"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleDownloadFile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded hover:bg-slate-800"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          </div>

          <div className="p-5 max-h-[680px] overflow-auto">
            <pre className="whitespace-pre-wrap font-mono text-xs text-slate-800 leading-relaxed">
              {activeFile?.content || ''}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
