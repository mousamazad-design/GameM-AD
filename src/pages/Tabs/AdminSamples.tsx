import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from "firebase/storage";
import { db, storage } from "@/integrations/firebase/client";
import { Loader2, Plus, Trash2, Image as ImageIcon, Video, Link as LinkIcon } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Sample {
  id: string;
  title: string;
  type: "video" | "graphic";
  mediaUrl: string;
  thumbnailUrl?: string; // Optional if we want a separate thumbnail
  createdAt: number;
}

const AdminSamples = () => {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Form state
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"video" | "graphic">("graphic");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchSamples();
  }, []);

  const fetchSamples = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "samples"));
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Sample[];
      // Sort newest first
      setSamples(data.sort((a, b) => b.createdAt - a.createdAt));
    } catch (error) {
      console.error("Error fetching samples:", error);
      toast({ title: "Failed to load samples", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !file) {
      toast({ title: "Please provide a title and file", variant: "destructive" });
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // 1. Upload to Storage
      const storageRef = ref(storage, `samples/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          console.error("Upload error:", error);
          toast({ title: "Upload failed", variant: "destructive" });
          setUploading(false);
        },
        async () => {
          // 2. Get URL
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

          // 3. Save to Firestore
          const docData = {
            title,
            type,
            mediaUrl: downloadURL,
            storagePath: uploadTask.snapshot.ref.fullPath, // Keep path for deletion
            createdAt: Date.now()
          };

          await addDoc(collection(db, "samples"), docData);

          toast({ title: "Sample added successfully!" });
          
          // Reset form
          setTitle("");
          setFile(null);
          (document.getElementById("sample-file") as HTMLInputElement).value = "";
          
          fetchSamples();
          setUploading(false);
        }
      );
    } catch (error) {
      console.error("Error adding sample:", error);
      toast({ title: "Failed to add sample", variant: "destructive" });
      setUploading(false);
    }
  };

  const handleDelete = async (sampleId: string, storagePath?: string) => {
    if (!confirm("Are you sure you want to delete this sample?")) return;

    try {
      // Delete from Firestore
      await deleteDoc(doc(db, "samples", sampleId));

      // Attempt to delete from Storage if path exists
      if (storagePath) {
        const fileRef = ref(storage, storagePath);
        try {
          await deleteObject(fileRef);
        } catch (storageError) {
          console.error("Failed to delete from storage:", storageError);
          // Don't fail the whole operation if storage delete fails
        }
      }

      toast({ title: "Sample deleted" });
      fetchSamples();
    } catch (error) {
      console.error("Error deleting sample:", error);
      toast({ title: "Failed to delete sample", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center bg-background/80 backdrop-blur-md pt-2 pb-4 z-10 border-b border-border">
        <h2 className="font-heading text-2xl font-bold uppercase text-foreground">Manage Samples</h2>
      </div>

      {/* Upload Form */}
      <section className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-heading text-lg font-bold uppercase border-b border-border pb-2 mb-4">Add New Sample</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Senior Highlight Edit"
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as "video" | "graphic")}
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
              >
                <option value="graphic">Graphic Design</option>
                <option value="video">Video Edit</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Upload File (Limit ~50MB)</label>
            <input
              id="sample-file"
              type="file"
              accept={type === 'video' ? 'video/*' : 'image/*'}
              onChange={handleFileChange}
              className="w-full bg-secondary border border-border rounded px-4 py-2 text-muted-foreground focus:border-primary focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/80"
            />
          </div>

          {uploading && (
            <div className="w-full bg-secondary rounded-full h-2.5">
              <div className="bg-primary h-2.5 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
            </div>
          )}

          <button
            type="submit"
            disabled={uploading || !title || !file}
            className="bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase px-6 py-2 rounded hover:brightness-110 transition disabled:opacity-50 flex items-center gap-2"
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            {uploading ? "Uploading..." : "Add Sample"}
          </button>
        </form>
      </section>

      {/* Samples List */}
      <section className="space-y-4">
        <h3 className="font-heading text-lg font-bold uppercase border-b border-border pb-2">Uploaded Samples ({samples.length})</h3>
        
        {samples.length === 0 ? (
          <p className="text-muted-foreground text-sm italic">No samples uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {samples.map((sample) => (
              <div key={sample.id} className="bg-card border border-border rounded-lg overflow-hidden group">
                <div className="aspect-video bg-black relative flex items-center justify-center overflow-hidden">
                  {sample.type === "video" ? (
                     <video src={sample.mediaUrl} className="w-full h-full object-cover" muted loop onMouseEnter={(e) => e.currentTarget.play()} onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }} />
                  ) : (
                    <img src={sample.mediaUrl} alt={sample.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm p-1.5 rounded text-white shadow-sm">
                    {sample.type === "video" ? <Video className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                  </div>
                </div>
                
                <div className="p-4">
                  <h4 className="font-bold text-foreground truncate">{sample.title}</h4>
                  <div className="flex items-center justify-between mt-4">
                    <a href={sample.mediaUrl} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground flex items-center gap-1 hover:text-primary transition-colors">
                      <LinkIcon className="w-3 h-3" /> View Source
                    </a>
                    
                    <button
                      onClick={() => handleDelete(sample.id, (sample as any).storagePath)}
                      className="text-red-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-colors"
                      title="Delete Sample"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminSamples;
