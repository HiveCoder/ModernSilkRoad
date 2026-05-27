"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categoryOptions = ["Electronics", "Gaming", "Furniture", "Fashion", "Books", "Accessories"];
const conditionOptions = ["new", "like-new", "good", "fair", "well-used"];
const GUEST_OWNER_ID_STORAGE_KEY = "msr_guest_owner_id";

function getClientOwnerId(): string {
  const existing = localStorage.getItem(GUEST_OWNER_ID_STORAGE_KEY);
  if (existing) {
    return existing;
  }

  const created = `guest-${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(GUEST_OWNER_ID_STORAGE_KEY, created);
  return created;
}

export default function NewListingPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [condition, setCondition] = useState<(typeof conditionOptions)[number]>("good");
  const [tradeValue, setTradeValue] = useState("");
  const [location, setLocation] = useState("");
  const [tags, setTags] = useState("");
  const [wantedTags, setWantedTags] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]);
  const [uploadedImageNames, setUploadedImageNames] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoName, setVideoName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const previewTags = tags
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .slice(0, 4);

  const previewWantedTags = wantedTags
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .slice(0, 3);

  const previewImage = uploadedImageUrls[0] || imageUrl.trim();

  function readAsDataUrl(file: File) {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        if (result) {
          resolve(result);
          return;
        }

        reject(new Error("Invalid image data."));
      };
      reader.onerror = () => reject(new Error("Unable to read image."));
      reader.readAsDataURL(file);
    });
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) {
      return;
    }

    setError("");
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      setError("Please upload image files only.");
      event.target.value = "";
      return;
    }

    try {
      const encodedImages = await Promise.all(imageFiles.map((file) => readAsDataUrl(file)));
      setUploadedImageUrls((current) => [...current, ...encodedImages]);
      setUploadedImageNames((current) => [...current, ...imageFiles.map((file) => file.name)]);
    } catch {
      setError("Unable to read one or more image files.");
    } finally {
      event.target.value = "";
    }
  }

  function handleVideoUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setError("");

    if (!file.type.startsWith("video/")) {
      setError("Please upload a video file.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setVideoUrl(result);
      setVideoName(file.name);
    };
    reader.onerror = () => {
      setError("Unable to read the selected video.");
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const normalizedImages = [...uploadedImageUrls, imageUrl.trim()].filter(Boolean);
      if (normalizedImages.length === 0) {
        setError("Please upload at least one photo or provide an image URL.");
        return;
      }

      const response = await fetch("/api/listings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ownerId: getClientOwnerId(),
          ownerName: displayName.trim() || undefined,
          title: title.trim(),
          description: description.trim(),
          category,
          condition,
          tradeValue: Number(tradeValue),
          location: location.trim(),
          tags: tags
            .split(",")
            .map((entry) => entry.trim())
            .filter(Boolean),
          wantedTags: wantedTags
            .split(",")
            .map((entry) => entry.trim())
            .filter(Boolean),
          images: normalizedImages,
          videoUrl: videoUrl.trim() || undefined
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(typeof payload.error === "string" ? payload.error : "Unable to create listing.");
        return;
      }

      const stored = JSON.parse(localStorage.getItem("msr_created_listings") ?? "[]") as unknown;
      const nextStored = Array.isArray(stored) ? stored : [];
      nextStored.unshift(payload.data);
      localStorage.setItem("msr_created_listings", JSON.stringify(nextStored));

      router.push(`/item/${payload.data.id}`);
      router.refresh();
    } catch {
      setError("Unexpected error occurred while creating the listing.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(183,116,48,0.15),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-[#d8b48f] bg-[#fff8ea] p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#8a5a2e]">Listings</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-[#4f2d14]">Create New Listing</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#775133]">
          Add a real item with a photo, clear details, and a fair swap value. Your listing will appear in the marketplace
          immediately after submission.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-4 rounded-3xl border border-[#d8b48f] bg-[#fffdf7] p-6 shadow-sm" onSubmit={handleSubmit}>
          <Input
            placeholder="Display name (optional)"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="Item title" value={title} onChange={(event) => setTitle(event.target.value)} />
            <Input placeholder="Location" value={location} onChange={(event) => setLocation(event.target.value)} />
          </div>

          <textarea
            className="h-28 w-full rounded-2xl border border-slate-200 p-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            placeholder="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <select
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categoryOptions.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
            <select
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
              value={condition}
              onChange={(event) => setCondition(event.target.value as (typeof conditionOptions)[number])}
            >
              {conditionOptions.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              placeholder="Trade value"
              type="number"
              value={tradeValue}
              onChange={(event) => setTradeValue(event.target.value)}
            />
            <Input placeholder="Primary image URL" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} />
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Upload listing photos</p>
                <p className="text-xs text-slate-500">Add clear photos to help others evaluate your item quickly.</p>
              </div>
              <label className="inline-flex cursor-pointer items-center rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                Choose photos
                <input className="hidden" type="file" accept="image/*" multiple onChange={handleImageUpload} />
              </label>
            </div>

            {uploadedImageUrls.length > 0 ? (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {uploadedImageUrls.map((uploadedImage, index) => (
                  <div key={`${uploadedImageNames[index] ?? "image"}-${index}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="relative aspect-square">
                      <Image
                        src={uploadedImage}
                        alt={uploadedImageNames[index] ?? `Uploaded photo ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 45vw, 160px"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-3 py-2 text-xs">
                      <span className="truncate text-slate-500">{uploadedImageNames[index] ?? `Photo ${index + 1}`}</span>
                      <button
                        type="button"
                        className="font-semibold text-rose-600 hover:text-rose-700"
                        onClick={() => {
                          setUploadedImageUrls((current) => current.filter((_, imageIndex) => imageIndex !== index));
                          setUploadedImageNames((current) => current.filter((_, imageIndex) => imageIndex !== index));
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-500">No uploaded photos yet. You can still use the image URL field above.</p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="listing-tags" className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Item tags
                </label>
                <Input
                  id="listing-tags"
                  placeholder="camera, mirrorless, travel"
                  value={tags}
                  onChange={(event) => setTags(event.target.value)}
                />
                <p className="text-xs text-slate-500">Use keywords buyers will likely search for.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="listing-wanted-tags" className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Wanted tags
                </label>
                <Input
                  id="listing-wanted-tags"
                  placeholder="laptop, ipad, drone"
                  value={wantedTags}
                  onChange={(event) => setWantedTags(event.target.value)}
                />
                <p className="text-xs text-slate-500">Tell traders what you are open to receive.</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Upload listing video</p>
                <p className="text-xs text-slate-500">Optional. Short videos work best for previews and trade confidence.</p>
              </div>
              <label className="inline-flex cursor-pointer items-center rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                Choose video
                <input className="hidden" type="file" accept="video/*" onChange={handleVideoUpload} />
              </label>
            </div>

            {videoUrl ? (
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <video controls className="h-full w-full max-h-72 bg-black object-cover" src={videoUrl} />
                <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-500">
                  <span>{videoName || "Uploaded video"}</span>
                  <button
                    type="button"
                    className="font-semibold text-rose-600 hover:text-rose-700"
                    onClick={() => {
                      setVideoUrl("");
                      setVideoName("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {error ? <p className="text-sm text-rose-600">{error}</p> : null}

          <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-2">
            <Button disabled={loading}>{loading ? "Creating..." : "Create Listing"}</Button>
            <Link href="/dashboard">
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </Link>
          </div>
        </form>

        <aside className="h-fit rounded-3xl border border-[#d8b48f] bg-[#fffdf7] p-6 shadow-sm lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8a5a2e]">Live preview</p>
          <h2 className="mt-2 text-xl font-bold text-[#4f2d14]">How your listing will appear</h2>

          <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
            <div className="relative aspect-[4/3] bg-slate-100">
              {previewImage ? (
                <Image
                  src={previewImage}
                  alt={title || "Listing preview"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-500">Image preview</div>
              )}
            </div>

            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-base font-bold text-slate-900">{title || "Item title"}</p>
                  <p className="text-xs text-slate-500">{category}</p>
                </div>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                  {tradeValue ? `$${tradeValue}` : "Value"}
                </span>
              </div>

              <p className="text-sm text-slate-600">{description || "Description appears here."}</p>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{condition}</span>
                {previewTags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Wanted items</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {previewWantedTags.length > 0 ? (
                    previewWantedTags.map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                        #{tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">Add a few wanted tags to guide better offers.</span>
                  )}
                </div>
              </div>

              {videoUrl ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Video preview
                  </div>
                  <video controls className="h-full w-full max-h-56 bg-black object-cover" src={videoUrl} />
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-3 py-4 text-xs text-slate-500">
                  Add a short video to make the listing feel more trustworthy and complete.
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
