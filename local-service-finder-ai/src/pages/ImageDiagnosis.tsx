
import { useState } from "react";
import { Link } from "react-router-dom";
import { ImagePlus } from "lucide-react";

function ImageDiagnosis() {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
  };

  return (
    <div className="min-h-screen bg-light px-6 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm">
        <Link to="/" className="font-semibold text-primary">
          ← Back to Home
        </Link>

        <div className="mt-8 text-center">
          <div className="mx-auto inline-flex rounded-2xl bg-accent p-4 text-primary">
            <ImagePlus size={32} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-dark">
            AI Image Problem Diagnosis
          </h1>

          <p className="mt-3 text-gray-600">
            Upload an image of the damaged item to start the diagnosis process.
          </p>
        </div>

        <label className="mt-8 flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-primary p-8 text-center hover:bg-accent">
          <ImagePlus size={35} className="text-primary" />
          <span className="mt-3 font-semibold text-dark">
            Choose an Image
          </span>
          <span className="mt-2 text-sm text-gray-500">
            JPG, PNG or WEBP (Maximum 5 MB)
          </span>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        {preview && (
          <div className="mt-6">
            <img
              src={preview}
              alt="Uploaded problem preview"
              className="mx-auto max-h-72 rounded-xl object-contain"
            />
            <p className="mt-3 text-center text-sm text-gray-600">
              Selected file: {fileName}
            </p>
            <p className="mt-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              Image uploaded for preview. AI diagnosis will be available after
              connecting the image classification model.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageDiagnosis;
