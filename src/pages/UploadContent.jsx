import { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";
import { v4 as uuid } from "uuid";

export default function UploadContent() {
  const [file, setFile] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [lang, setLang] = useState("English");
  const [uploading, setUploading] = useState(false);
  const [url, setUrl] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    const storageRef = ref(storage, `audio/${uuid()}-${file.name}`);
    await uploadBytes(storageRef, file);
    const dlUrl = await getDownloadURL(storageRef);
    setUrl(dlUrl);
    setUploading(false);
  };

  return (
    <div className="max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">Upload Audio</h1>
      <form onSubmit={handleUpload} className="space-y-4">
        <input type="file" accept=".ogg,audio/ogg" onChange={(e) => setFile(e.target.files[0])} />
        <input type="text" placeholder="Keyword" value={keyword}
               onChange={(e) => setKeyword(e.target.value)} className="w-full border p-2 rounded" />
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full border p-2 rounded">
          <option>English</option>
          <option>Yorùbá</option>
          <option>Hausa</option>
          <option>Igbo</option>
        </select>
        <button type="submit" disabled={uploading}
                className="bg-blue-600 text-white px-4 py-2 rounded">
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </form>
      {url && <p className="text-green-600">Uploaded: <a href={url} target="_blank">{url}</a></p>}
    </div>
  );
}
