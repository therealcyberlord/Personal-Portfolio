import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import FlightMap from "@/components/FlightMap";
import usePageTitle from "@/hooks/usePageTitle";
import { posts } from "@/data/posts";
import { pilots } from "@/data/flyoverBench";

function Blog() {
  usePageTitle("Blog");

  return (
    <div className="px-6 pt-36 pb-24">
      <div className="mx-auto max-w-5xl">
        <PageHeader eyebrow="Writing" title="Blog" description="Notes on things I build and test." />

        {posts.map((post) => (
          <Reveal key={post.path}>
            <Link
              to={post.path}
              className="card group flex flex-col-reverse gap-6 hover:-translate-y-0.5 hover:border-gold-500/40 md:flex-row md:items-center md:gap-10"
            >
              <div className="flex-1 md:pl-2">
                <p className="font-mono text-xs text-navy-500">{post.date}</p>
                <h2 className="display mt-3 text-3xl text-navy-200 transition-colors group-hover:text-gold-300 md:text-4xl">
                  {post.title}
                </h2>
                <p className="mt-4 text-lg text-navy-400">{post.description}</p>
              </div>
              <div className="shrink-0 md:w-96">
                <FlightMap pilot={pilots[0]} />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default Blog;
