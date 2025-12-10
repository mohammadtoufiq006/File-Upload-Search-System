"use client";
import React, { useState } from 'react'
import useIsClient from "./hooks/useIsClient";

interface SearchRes{
  success?: boolean,
  message?: string,
  data?: {
    path: string,
    size: string
  };
}

interface UploadStatus{
  success?: boolean,
  message?: string
}

export default function Home() {
  const [query, setQuery] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [res, setRes] = useState<SearchRes | null>(null);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus | null>(null);

  const isClient = useIsClient();
  if (!isClient) return null;

  const handleSearch = async() => {
    try {
      const res = await fetch(`http://localhost:3001/search?key=${query}`);
      const data: SearchRes = await res.json();
      setRes(data);
    } catch(error) {
      console.log(error);
      setRes({
        success: false,
        message: "Error searching file"
      });
    }
  };

  const handleUpload = async() => {
    if(!file) {
      alert("Please upload a file!");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:3001/upload", {
        method: "POST",
        body: formData
      });

      const data: UploadStatus = await res.json();
      setUploadStatus(data);
      setFile(null);
    } catch (error) {
      console.log(error);
      setUploadStatus(null);
      setFile(null);
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6 mt-12 bg-gray-100 rounded-lg font-sans">

      <h1 className="text-2xl font-bold text-center text-gray-800 mb-6"
      >File Search & Upload System</h1>

      {/* file serch section */}
      <div className='mb-8'
      >
        <h2 className='text-lg font-semibold text-gray-700 mb-4'
        >Search for a file</h2>
        <input type="text" 
        value={query}
        onChange={(e) => setQuery(e.target.value)} 
        placeholder='Enter file name'
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

        <button onClick={handleSearch}
        className='mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800
        focus:outline-none focus:ring-2 focus:ring-gray-800 cursor-pointer'
        >
          Search
        </button>

        {
        res && (
          <div className='mt-6 p-4 bg-white border border-gray-200 rounded-lg'
          >
            {
              res.success ? (
                <div>
                  <h3 className="text-green-600 font-semibold">File found</h3>
                  <p className="text-gray-700"><strong>Path: </strong>{res.data?.path}</p>
                  <p className="text-gray-700"><strong>Size: </strong>{res.data?.size}</p>
                </div>
              ) : (
                <p className='text-red-500'>{res.message}</p>
              )
            }
          </div>
        )
      }

      </div>

      {/* file upload section */}
      <div className='mb-8'
      >
        <h2 className='text-lg font-semibold text-gray-700 mb-4'
        >Upload a file</h2>
        <input type="file"
        onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} 
        className='mb-4 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'/>
        <button onClick={handleUpload}
        className='mt-4 w-full bg-purple-800 text-white py-2 rounded-lg hover:bg-purple-600
        focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer'
        >
          Upload
        </button>

        {
          uploadStatus && (
            <div className='mt-6 p-4 bg-white border border-gray-200 rounded-lg'>
              {
                uploadStatus?.success ? (
                  <p className='text-green-600'>{uploadStatus.message}</p>
                ) : (
                  <p className='text-red-500'>{uploadStatus.message}</p>
                )
              }
            </div>
          )
        }

      </div>

    </div>

  )
}
