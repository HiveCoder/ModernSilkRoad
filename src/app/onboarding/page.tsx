"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BadgeCheck, Camera, UserRoundPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function OnboardingPage() {
  const router = useRouter();
  const profileUploadInputRef = useRef<HTMLInputElement | null>(null);
  const profileCameraInputRef = useRef<HTMLInputElement | null>(null);
  const verificationInputRef = useRef<HTMLInputElement | null>(null);

  const [displayName, setDisplayName] = useState("");
  const [city, setCity] = useState("");
  const [bio, setBio] = useState("");
  const [antiScamWarnings, setAntiScamWarnings] = useState(true);
  const [nearbyTradeAlerts, setNearbyTradeAlerts] = useState(true);
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [profilePhotoPreviewUrl, setProfilePhotoPreviewUrl] = useState<string | null>(null);
  const [verificationDocs, setVerificationDocs] = useState<File[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!profilePhoto) {
      setProfilePhotoPreviewUrl(null);
      return;
    }

    const nextPreviewUrl = URL.createObjectURL(profilePhoto);
    setProfilePhotoPreviewUrl(nextPreviewUrl);

    return () => {
      URL.revokeObjectURL(nextPreviewUrl);
    };
  }, [profilePhoto]);

  function handleProfilePhotoPicked(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] ?? null;
    setProfilePhoto(nextFile);
    setErrorMessage(null);
  }

  function handleVerificationDocsPicked(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    setVerificationDocs(files);
    setErrorMessage(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!displayName.trim()) {
      setErrorMessage("Please add a display name before finishing onboarding.");
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      localStorage.setItem(
        "msr_onboarding",
        JSON.stringify({
          displayName: displayName.trim(),
          city: city.trim(),
          bio: bio.trim(),
          antiScamWarnings,
          nearbyTradeAlerts,
          profilePhotoName: profilePhoto?.name ?? null,
          verificationDocNames: verificationDocs.map((file) => file.name)
        })
      );

      router.push("/trade");
      router.refresh();
    } catch {
      setErrorMessage("Could not save onboarding details. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="mx-auto max-w-3xl space-y-6 px-4 pb-20 pt-8 sm:px-6 lg:px-8" onSubmit={handleSubmit}>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black text-slate-900">User onboarding</h1>
        <p className="mt-1 text-sm text-slate-600">Set up your profile and trust signals before your first trade.</p>
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <UserRoundPen className="h-4 w-4 text-brand-600" />
          Profile basics
        </div>
        <Input placeholder="Display name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
        <Input placeholder="City" value={city} onChange={(event) => setCity(event.target.value)} />
        <textarea
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          className="h-24 w-full rounded-2xl border border-slate-200 p-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          placeholder="Short bio"
        />
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Camera className="h-4 w-4 text-brand-600" />
          Add profile photo + verification
        </div>
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={profileUploadInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleProfilePhotoPicked}
            />
            <input
              ref={profileCameraInputRef}
              type="file"
              accept="image/*"
              capture="user"
              className="hidden"
              onChange={handleProfilePhotoPicked}
            />
            <input
              ref={verificationInputRef}
              type="file"
              accept="image/*,.pdf"
              multiple
              className="hidden"
              onChange={handleVerificationDocsPicked}
            />

            <Button type="button" variant="secondary" onClick={() => profileUploadInputRef.current?.click()}>
              Upload photo
            </Button>
            <Button type="button" variant="secondary" onClick={() => profileCameraInputRef.current?.click()}>
              Take photo
            </Button>
            <Button type="button" variant="secondary" onClick={() => verificationInputRef.current?.click()}>
              Upload ID docs
            </Button>
          </div>

          <p className="mt-3 text-sm text-slate-500">Upload profile photo and ID verification documents.</p>

          {profilePhoto ? (
            <p className="mt-2 text-sm font-medium text-slate-700">Profile photo: {profilePhoto.name}</p>
          ) : (
            <p className="mt-2 text-sm text-slate-500">No profile photo selected yet.</p>
          )}

          {profilePhotoPreviewUrl ? (
            <img
              src={profilePhotoPreviewUrl}
              alt="Profile photo preview"
              className="mt-3 h-32 w-32 rounded-2xl border border-slate-200 object-cover"
            />
          ) : null}

          {verificationDocs.length > 0 ? (
            <p className="mt-3 text-sm text-slate-700">{verificationDocs.length} verification file(s) selected.</p>
          ) : null}
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <BadgeCheck className="h-4 w-4 text-brand-600" />
          Safety preferences
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300"
            checked={antiScamWarnings}
            onChange={(event) => setAntiScamWarnings(event.target.checked)}
          />
          Enable anti-scam warnings for low-fairness offers
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300"
            checked={nearbyTradeAlerts}
            onChange={(event) => setNearbyTradeAlerts(event.target.checked)}
          />
          Notify me about nearby recommended trades
        </label>
      </section>

      {errorMessage ? <p className="text-sm text-rose-600">{errorMessage}</p> : null}
      <Button size="lg" disabled={isSaving}>{isSaving ? "Saving..." : "Finish onboarding"}</Button>
    </form>
  );
}