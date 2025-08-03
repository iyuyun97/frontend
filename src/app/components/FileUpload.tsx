'use client';
import React, { useState } from 'react';

interface Props {
  setLeads: (data: any[]) => void;
  token: string;
}

const FileUpload: React.FC<Props> = ({ setLeads, token }) => {
  const [file, setFile] = useState<File | null>(null);

  const uploadTo = async (endpoint: string, onSuccess: (data: any) => void = () => {}) => {
    if (!file || !token) return alert("Please upload a file and login first.");

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`http://localhost:8000/api/${endpoint}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!res.ok) {
      alert(`Failed to ${endpoint}`);
      return;
    }

    const contentType = res.headers.get("Content-Type");

    if (contentType?.includes('application/json')) {
      const data = await res.json();
      onSuccess(data);
    } else {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "lead_report.xlsx";
      link.click();
    }
  };

  const sendEmail = async () => {
    if (!file || !token) return alert("Upload file dan login terlebih dahulu.");

    const formData = new FormData();
    formData.append('file', file);
    formData.append('email', 'user@example.com');

    const res = await fetch('http://localhost:8000/api/email_report', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();
    alert(data.message || "Email sent");
  };

  return (
    <div className="space-y-4 mb-6">
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="border p-2 w-full"
      />
      <div className="flex flex-wrap gap-2">
        <button onClick={() => uploadTo('upload_csv', setLeads)} className="px-4 py-2 bg-green-600 text-white rounded">Upload & Score</button>
        <button onClick={() => uploadTo('export_excel')} className="px-4 py-2 bg-yellow-500 text-white rounded">Export Excel</button>
        <button onClick={sendEmail} className="px-4 py-2 bg-purple-600 text-white rounded">Send Email</button>
        <button onClick={() => uploadTo('send_to_crm')} className="px-4 py-2 bg-pink-600 text-white rounded">Send to CRM</button>
      </div>
    </div>
  );
};

export default FileUpload;
