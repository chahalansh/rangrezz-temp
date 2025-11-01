'use client'
import React, { useEffect, useState } from "react";

export default function RangrezzRegistrationForm({
  scriptUrl = "https://script.google.com/macros/s/REPLACE_WITH_YOUR_DEPLOYED_URL/exec",
  events = ["Dance", "Drama", "Painting", "Music", "Other"],
}) {
  const [teamName, setTeamName] = useState("");
  const [eventName, setEventName] = useState(events[0]);
  const [memberCount, setMemberCount] = useState(1);
  const [members, setMembers] = useState([
    { name: "", phone: "", email: "", collegeId: "" },
  ]);
  const [hostelFacilities, setHostelFacilities] = useState("No");
  const [images, setImages] = useState([]); // File objects
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  // keep members array in sync with memberCount
  useEffect(() => {
    setMembers((prev) => {
      const copy = [...prev];
      while (copy.length < memberCount) {
        copy.push({ name: "", phone: "", email: "", collegeId: "" });
      }
      while (copy.length > memberCount) {
        copy.pop();
      }
      return copy;
    });
  }, [memberCount]);

  function handleMemberChange(index, field, value) {
    setMembers((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  }

  function handleFilesChange(e) {
    const files = Array.from(e.target.files || []);
    setImages(files);
  }

  // convert images to base64 strings
  async function encodeFilesToBase64(files) {
    const readers = files.map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            // result is like "data:<mime>;base64,AAAA..."
            const dataUrl = reader.result;
            resolve({
              name: file.name,
              type: file.type,
              size: file.size,
              dataUrl,
              // store only base64 string without header, we also keep header if you prefer
              base64: dataUrl.split(",")[1],
            });
          };
          reader.onerror = (err) => reject(err);
          reader.readAsDataURL(file);
        })
    );
    return Promise.all(readers);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    // basic validation
    if (!teamName.trim()) {
      setError("Please enter Team Name.");
      return;
    }
    if (!eventName) {
      setError("Select an event.");
      return;
    }
    if (members.some((m) => !m.name.trim())) {
      setError("Please fill name for each member.");
      return;
    }

    try {
      setSubmitting(true);
      // encode images
      const encodedImages = images.length
        ? await encodeFilesToBase64(images)
        : [];

      const payload = {
        timestamp: new Date().toISOString(),
        teamName: teamName.trim(),
        eventName,
        memberCount,
        members,
        hostelFacilities,
        images: encodedImages.map((f) => ({
          filename: f.name,
          mimeType: f.type || "image/jpeg",
          base64: f.base64,
          size: f.size,
        })),
      };

      const res = await fetch(scriptUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server returned ${res.status}: ${text}`);
      }
      const json = await res.json();
      // Expecting JSON { success: true, message: "...", sheetRowUrl?: "..."}
      if (json.success) {
        setMessage(json.message || "Registration saved successfully.");
        // reset
        setTeamName("");
        setEventName(events[0]);
        setMemberCount(1);
        setMembers([{ name: "", phone: "", email: "", collegeId: "" }]);
        setHostelFacilities("No");
        setImages([]);
      } else {
        throw new Error(json.message || "Unknown server error");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg-Copy.png"
          alt="background"
          className="w-full h-full object-cover opacity-95"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto py-16 px-6">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8">
          <h2 className="font-rye text-[#8B0000] text-3xl mb-4">Rangrezz Registration</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Team Name</label>
              <input
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
                placeholder="e.g., Team Kavi"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Event</label>
                <select
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 p-2"
                >
                  {events.map((ev) => (
                    <option key={ev} value={ev}>
                      {ev}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Hostel Facilities</label>
                <select
                  value={hostelFacilities}
                  onChange={(e) => setHostelFacilities(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 p-2"
                >
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Number of Members</label>
              <select
                value={memberCount}
                onChange={(e) => setMemberCount(Number(e.target.value))}
                className="mt-1 block w-28 rounded-md border-gray-300 p-2"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              {members.map((m, idx) => (
                <div key={idx} className="p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold mb-2">Member {idx + 1}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      placeholder="Full name"
                      value={m.name}
                      onChange={(e) => handleMemberChange(idx, "name", e.target.value)}
                      className="p-2 rounded-md border"
                    />
                    <input
                      placeholder="Phone"
                      value={m.phone}
                      onChange={(e) => handleMemberChange(idx, "phone", e.target.value)}
                      className="p-2 rounded-md border"
                    />
                    <input
                      placeholder="Email"
                      value={m.email}
                      onChange={(e) => handleMemberChange(idx, "email", e.target.value)}
                      className="p-2 rounded-md border"
                    />
                    <input
                      placeholder="College ID / Roll No (optional)"
                      value={m.collegeId}
                      onChange={(e) => handleMemberChange(idx, "collegeId", e.target.value)}
                      className="p-2 rounded-md border"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Upload Images (team poster, group photo, etc.)</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFilesChange}
                className="mt-1 block"
              />
              <p className="text-xs text-gray-500 mt-1">We recommend JPEG/PNG, up to 10 MB per image.</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#8B0000] text-white px-6 py-2 rounded-lg font-semibold shadow hover:opacity-90 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Registration"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTeamName("");
                  setEventName(events[0]);
                  setMemberCount(1);
                  setMembers([{ name: "", phone: "", email: "", collegeId: "" }]);
                  setHostelFacilities("No");
                  setImages([]);
                  setError(null);
                  setMessage(null);
                }}
                className="bg-gray-200 px-4 py-2 rounded-md"
              >
                Reset
              </button>
            </div>

            {error && <div className="text-red-600 mt-2">{error}</div>}
            {message && <div className="text-green-700 mt-2">{message}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}
