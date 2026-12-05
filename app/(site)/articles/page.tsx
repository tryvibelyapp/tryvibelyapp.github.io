import MovedTo, { movedMetadata } from "../_components/MovedTo";

// The blog was at /articles until December 2026, and the app's Tutorials menu
// (Vibely 4.0.4) still opens tryvibely.app/articles: send it to /blog.
export const metadata = movedMetadata("/blog");

export default function OldArticlesPage() {
  return <MovedTo to="/blog" name="The blog" />;
}
