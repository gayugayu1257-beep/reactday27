import { lazy, Suspense } from "react";

const ImageItem = lazy(() => import("./ImageItem"));

export default function Gallery() {
  return (
    <Suspense fallback={<p>Loading Images...</p>}>
      <ImageItem src="https://via.placeholder.com/150" />
      <ImageItem src="https://via.placeholder.com/160" />
    </Suspense>
  );
}
