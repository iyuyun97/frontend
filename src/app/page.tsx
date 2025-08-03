'use client';
import { useState } from 'react';
import FileUpload from './components/FileUpload';
import LeadTable from './components/LeadTable';
import PriorityChart from './components/Chart';
import LoginForm from './components/LoginForm';

export default function Home() {
  const [leads, setLeads] = useState<any[]>([]);
  const [token, setToken] = useState<string>('');
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Lead Scoring App</h1>

      {!loggedIn ? (
        <LoginForm setToken={setToken} setLoggedIn={setLoggedIn} />
      ) : (
        <>
          <div className="mb-6 text-green-700 font-semibold">✅ Logged in</div>
          <FileUpload setLeads={setLeads} token={token} />
        </>
      )}

      {leads.length > 0 && (
        <>
          <LeadTable data={leads} />
          <PriorityChart data={leads} />
        </>
      )}
    </main>
  );
}
