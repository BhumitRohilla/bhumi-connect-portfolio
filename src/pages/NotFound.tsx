import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SmallFooter } from "@/components/layout/Footer";
import { Container } from "@/components/ui-kit";

const NotFound = () => (
  <Layout footer={<SmallFooter />}>
    <Container className="flex min-h-[60vh] flex-col justify-center gap-7 py-20">
      <p className="font-mono text-[13px] text-muted">404</p>
      <h1 className="text-[56px] font-extrabold leading-[0.94] md:text-[104px]">
        Page <span className="mark">not found</span>
      </h1>
      <p className="max-w-[640px] text-[17px] leading-[1.55] text-body md:text-[20px]">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="self-start rounded-full bg-ink px-6 py-4 font-medium text-paper no-underline hover:text-paper hover:opacity-85"
      >
        Return to Home
      </Link>
    </Container>
  </Layout>
);

export default NotFound;
