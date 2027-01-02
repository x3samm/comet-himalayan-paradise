"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

type GuestReview = { full_name: string; location: string; message: string };
type ReviewPage = { items: GuestReview[]; hasNext: boolean };
export function useGuestReviews(page = 1) {
  const [result, setResult] = useState<ReviewPage>({ items: [], hasNext: false });
  const [loadedPage, setLoadedPage] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (process.env.CHP_LIVE_SITE !== "true") return;
    const controller = new AbortController();
    fetch(`/api/guest-feedback?page=${page}`, { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("Could not load reviews");
        const data = await response.json();
        if (controller.signal.aborted) return;
        setResult({ items: Array.isArray(data.items) ? data.items : [], hasNext: data.hasNext === true });
        setLoadedPage(page);
        setFailed(false);
      })
      .catch(() => { if (!controller.signal.aborted) { setLoadedPage(page); setFailed(true); } });
    return () => controller.abort();
  }, [page]);
  return { ...result, loading: loadedPage !== page, failed };
}

export function PublishedReviewCard({ review }: { review: GuestReview }) {
  return (
    <article className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      <Quote className="w-8 h-8 text-green-100 fill-green-100 mb-3" aria-hidden />
      <blockquote className="text-slate-700 text-sm leading-relaxed italic flex-1 whitespace-pre-wrap break-words">&ldquo;{review.message}&rdquo;</blockquote>
      <div className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-100">
        <div aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-green-100 font-semibold text-green-900">{review.full_name.trim().slice(0,1).toUpperCase()}</div>
        <div className="min-w-0 break-words">
          <p className="font-semibold text-slate-800 text-sm">{review.full_name}</p>
          <p className="text-slate-500 text-xs">{review.location}</p>
        </div>
      </div>
    </article>
  );
}

export function AllPublishedGuestReviews() {
  const [page, setPage] = useState(1);
  const { items, hasNext, loading, failed } = useGuestReviews(page);
  if (!items.length && page === 1) return null;
  return (
    <div className="mt-14">
      <h2 className="mb-5 text-xl font-semibold text-chp-forest">Guest-submitted reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy={loading}>
        {items.map((review, index) => <PublishedReviewCard key={index} review={review} />)}
      </div>
      {failed && <p role="alert" className="mt-4 text-sm text-stone-600">Reviews are temporarily unavailable. Please refresh the page.</p>}
      {(hasNext || page > 1) && <nav aria-label="Guest review pages" className="mt-5 flex justify-between text-sm font-semibold text-green-900">
        {page > 1 && <button type="button" disabled={loading} onClick={() => setPage(p => p - 1)}>Previous reviews</button>}
        {hasNext && <button type="button" disabled={loading || failed} className="ml-auto" onClick={() => setPage(p => p + 1)}>More reviews</button>}
      </nav>}
    </div>
  );
}
