import { useRef, useState } from "react";
import { ChevronDown, Heart, ImagePlus, Star, UploadCloud } from "lucide-react";

export default function TradeJournalEntryForm() {
  const [selectedTradeType, setSelectedTradeType] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const [emotionRating, setEmotionRating] = useState(0);
  const [hoverEmotion, setHoverEmotion] = useState(0);

  const [tradeRating, setTradeRating] = useState(0);
  const [hoverTrade, setHoverTrade] = useState(0);

  const [uploadedImage, setUploadedImage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [notes, setNotes] = useState("");

  const fileInputRef = useRef(null);
  const notesRef = useRef(null);

  const visible = isExpanded || selectedTradeType !== "";

  const handleTradeTypeChange = (e) => {
    const value = e.target.value;
    setSelectedTradeType(value);
    if (value) setIsExpanded(true);
  };

  const openFilePicker = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const imageUrl = URL.createObjectURL(file);
    setUploadedImage(imageUrl);
  };

  const onFileInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const autoResizeNotes = (value) => {
    setNotes(value);
    const el = notesRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl border border-emerald-900/60 bg-slate-950 p-5 text-slate-100 shadow-2xl sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-wide text-emerald-300">Trade Journal Entry</h2>
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg border border-emerald-800/70 bg-emerald-900/20 px-3 py-2 text-sm text-emerald-200 transition hover:bg-emerald-800/30"
        >
          Toggle Form
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${visible ? "rotate-180" : "rotate-0"}`}
          />
        </button>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium text-slate-300">Select Trade Setup</label>
        <select
          value={selectedTradeType}
          onChange={handleTradeTypeChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-600/30"
        >
          <option value="">Choose setup...</option>
          <option value="breakout">Breakout</option>
          <option value="retest">Retest</option>
          <option value="trend-continuation">Trend Continuation</option>
          <option value="reversal">Reversal</option>
          <option value="scalp">Scalp</option>
        </select>
      </div>

      <div
        className={`grid gap-5 overflow-hidden transition-all duration-500 ease-out ${
          visible ? "max-h-[1200px] translate-y-0 opacity-100" : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="mb-3 text-sm font-medium text-slate-300">Emotion Selector</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((value) => {
                const active = (hoverEmotion || emotionRating) >= value;
                return (
                  <button
                    key={`heart-${value}`}
                    type="button"
                    onMouseEnter={() => setHoverEmotion(value)}
                    onMouseLeave={() => setHoverEmotion(0)}
                    onClick={() => setEmotionRating(value)}
                    className="cursor-pointer rounded-md p-1.5 transition-transform duration-150 hover:scale-110 active:scale-95"
                    aria-label={`Emotion ${value}`}
                  >
                    <Heart
                      size={26}
                      className={`transition-colors duration-200 ${
                        active ? "fill-rose-500 text-rose-500" : "text-slate-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="mb-3 text-sm font-medium text-slate-300">Trade Rating</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((value) => {
                const active = (hoverTrade || tradeRating) >= value;
                return (
                  <button
                    key={`star-${value}`}
                    type="button"
                    onMouseEnter={() => setHoverTrade(value)}
                    onMouseLeave={() => setHoverTrade(0)}
                    onClick={() => setTradeRating(value)}
                    className="cursor-pointer rounded-md p-1.5 transition-transform duration-150 hover:scale-110 active:scale-95"
                    aria-label={`Trade rating ${value}`}
                  >
                    <Star
                      size={26}
                      className={`transition-colors duration-200 ${
                        active ? "fill-amber-400 text-amber-400" : "text-slate-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="mb-3 text-sm font-medium text-slate-300">Image Upload</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={onFileInputChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={openFilePicker}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              className={`group relative flex aspect-square w-full cursor-pointer items-center justify-center rounded-xl border-2 border-dashed p-3 transition ${
                isDragging
                  ? "border-emerald-400 bg-emerald-500/10"
                  : "border-slate-600 bg-slate-900 hover:border-emerald-500 hover:bg-emerald-500/5"
              }`}
            >
              {uploadedImage ? (
                <img
                  src={uploadedImage}
                  alt="Trade upload preview"
                  className="h-full w-full rounded-lg object-cover"
                />
              ) : (
                <div className="text-center">
                  <ImagePlus size={34} className="mx-auto mb-2 text-slate-400 transition group-hover:text-emerald-300" />
                  <p className="text-sm text-slate-400">Click or drag an image here</p>
                </div>
              )}

              {uploadedImage && (
                <div className="absolute bottom-2 right-2 rounded-md bg-slate-950/80 px-2 py-1 text-xs text-emerald-200">
                  Replace <UploadCloud size={12} className="ml-1 inline" />
                </div>
              )}
            </button>
          </section>

          <section className="rounded-xl border border-yellow-700/50 bg-yellow-200 p-4 text-slate-900 shadow-[0_12px_24px_rgba(0,0,0,0.25)]">
            <p className="mb-3 text-sm font-semibold text-yellow-900">Trade Notes</p>
            <div className="relative">
              <textarea
                ref={notesRef}
                value={notes}
                onChange={(e) => autoResizeNotes(e.target.value)}
                placeholder="Add notes..."
                rows={4}
                className="w-full resize-none overflow-hidden rounded-md border border-yellow-700/50 bg-yellow-100/80 p-3 text-sm text-slate-900 outline-none ring-yellow-600/40 transition focus:ring-2"
              />
              <span className="pointer-events-none absolute bottom-0 right-0 h-0 w-0 border-b-[22px] border-l-[22px] border-b-yellow-400 border-l-transparent" />
            </div>
          </section>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-slate-800 bg-slate-900/80 p-3 text-xs text-slate-400">
        <span className="mr-4">selectedTradeType: {selectedTradeType || "none"}</span>
        <span className="mr-4">emotionRating: {emotionRating}</span>
        <span className="mr-4">tradeRating: {tradeRating}</span>
        <span className="mr-4">uploadedImage: {uploadedImage ? "set" : "none"}</span>
        <span>notes: {notes ? "set" : "empty"}</span>
      </div>
    </div>
  );
}
