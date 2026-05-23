/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Share, Users, History, Activity, MessageSquare, Plus, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { Comment, VersionHistory } from '../types';
import { versionControlLog } from '../data';

interface CollaborationProps {
  comments: Comment[];
  onAddComment: (comment: Comment) => void;
}

export default function Collaboration({ comments, onAddComment }: CollaborationProps) {
  const [newComment, setNewComment] = useState('');
  const [logs, setLogs] = useState<VersionHistory[]>(versionControlLog);
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'history'>('chat');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteSuccess, setInviteSuccess] = useState('');

  const sendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const author = 'Alex Rivera (Staff)';
    onAddComment({
      id: `comment-${comments.length + 1}`,
      user: author,
      text: newComment,
      timestamp: new Date().toISOString().replace('T', ' ').substring(11, 16)
    });
    setNewComment('');
  };

  const inviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setInviteSuccess(`Invitation token emitted successfully to ${inviteEmail}.`);
    setInviteEmail('');
    setTimeout(() => setInviteSuccess(''), 2500);
  };

  return (
    <div id="collaboration-root" className="flex-1 overflow-y-auto p-6 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Title */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-slate-900">Collaboration & Version Control Logs</h1>
            <p className="text-xs text-slate-505 font-sans mt-0.5">
              Review team discussions, track git commits hashes, emit sharing tokens, and manage client permissions.
            </p>
          </div>
          <span className="text-[10px] font-mono bg-slate-200 text-slate-750 px-2 py-1 rounded">
            TEAM SESSION STATIONS: ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Panel: Discuss & Revision loop (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="h-11 bg-slate-50 border-b border-slate-200 px-4 flex gap-4">
                <button
                  id="tab-collab-chat"
                  onClick={() => setActiveSubTab('chat')}
                  className={`h-11 px-2 text-xs font-sans font-medium border-b-2 flex items-center gap-1.5 transition-colors ${
                    activeSubTab === 'chat' ? 'border-slate-900 text-slate-905 font-semibold' : 'border-transparent text-slate-505'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Discussion Boards ({comments.length})
                </button>
                <button
                  id="tab-collab-history"
                  onClick={() => setActiveSubTab('history')}
                  className={`h-11 px-2 text-xs font-sans font-medium border-b-2 flex items-center gap-1.5 transition-colors ${
                    activeSubTab === 'history' ? 'border-slate-905 text-slate-905 font-semibold' : 'border-transparent text-slate-505'
                  }`}
                >
                  <History className="w-3.5 h-3.5" /> Workspace Git Commit Hashes
                </button>
              </div>

              {/* Discuss Chat content loop */}
              {activeSubTab === 'chat' && (
                <div className="p-5 space-y-4">
                  <div className="space-y-3.5 max-h-72 overflow-y-auto">
                    {comments.map((comm) => (
                      <div key={comm.id} className="p-3 border border-slate-100 rounded bg-slate-50/50 relative">
                        <div className="flex justify-between text-[10px] font-mono text-slate-505 mb-2.5 pb-1 border-b border-slate-100">
                          <span className="font-semibold text-slate-800">{comm.user}</span>
                          <span>{comm.timestamp} UTC</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-sans">
                          {comm.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={sendComment} className="pt-4 border-t border-slate-100">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-semibold">
                      Publish internal comment board log
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="collab-chat-input"
                        placeholder="Type discussion message (No emojis)..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800"
                      />
                      <button
                        type="submit"
                        id="submit-collab-chat"
                        className="px-4 py-2 bg-slate-905 text-white hover:bg-slate-800 rounded font-sans text-xs font-medium"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Version History logs */}
              {activeSubTab === 'history' && (
                <div className="p-5 space-y-4 font-mono text-xs">
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {logs.map((commit) => (
                      <div key={commit.id} className="p-4 border border-slate-200 rounded bg-slate-50/60 relative hover:border-slate-400 transition-colors">
                        <div className="flex justify-between items-center mb-2.5">
                          <span className="text-[10px] font-bold text-slate-905 bg-slate-200 px-1.5 py-0.5 rounded tracking-wide">
                            COMMIT_HASH: {commit.hash}
                          </span>
                          <span className="text-[10px] text-slate-500">{commit.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-705 leading-relaxed font-sans mb-3">
                          {commit.description}
                        </p>
                        <div className="text-[9px] text-slate-505">
                          <span>Verified signature: {commit.author}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50/50 text-right">
              <span className="text-[10px] font-mono text-slate-400">
                LOG INTEGRATIONS: GIT-COMMIT-HASH SHA-256 CHECK-OK
              </span>
            </div>
          </div>

          {/* Right Panel: Invite members & sharing tokens (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* 1. Share invite tokens */}
            <div className="bg-white p-5 border border-slate-200 rounded shadow-sm space-y-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">Invite Team Member</span>
              
              {inviteSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-250 text-xs rounded font-sans flex items-center justify-between">
                  <span>{inviteSuccess}</span>
                </div>
              )}

              <form onSubmit={inviteMember} className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    required
                    id="invite-email-input"
                    placeholder="teammate@domain.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800"
                  />
                </div>

                <div className="pt-1.5">
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">Permission Scope</span>
                  <select className="w-full font-mono text-xs px-2.5 py-1.5 border border-slate-200 rounded focus:outline-none focus:border-slate-800">
                    <option>Scope: Read-Only (Auditor)</option>
                    <option>Scope: Read-Write (Analyst)</option>
                    <option>Scope: Administrator (Full Ops)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  id="submit-invite"
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded font-sans text-xs font-medium flex items-center justify-center gap-1.5"
                >
                  Deploy Invite Token <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* 2. Security validation summary */}
            <div className="bg-white p-5 border border-slate-200 rounded shadow-sm space-y-3.5 text-xs text-slate-600 font-sans">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-slate-900">Compliance & Encryption logs</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                All changes, uploads, metric edits, and layouts made in this sandbox are stored local-first inside secure isolation pools. Remote commit sync occurs strictly on direct user request signature blocks.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
